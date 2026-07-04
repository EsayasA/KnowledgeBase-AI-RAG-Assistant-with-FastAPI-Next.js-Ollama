from fastapi import FastAPI, UploadFile, File
import shutil
import os
from config import CHAT_MODEL
from ingest import index_pdf, delete_pdf_vectors
from rag import retrieve, build_context
import ollama
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from auth_utils import hash_password, verify_password, create_access_token, get_current_user, require_admin
from users import create_user, get_user, users_db
from auth_utils import require_admin
from fastapi import Depends, HTTPException
from fastapi.responses import StreamingResponse

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AuthRequest(BaseModel):
    email: str
    password: str

class QueryRequest(BaseModel):
    question: str
    history: list[dict] = []


def is_rag_query(q: str):
    keywords = ["what", "define", "explain", "how", "paper", "pdf", "KG", "knowledge"]
    return any(k.lower() in q.lower() for k in keywords)

def is_small_talk(q: str):
    small_talk = ["hello", "hi", "hey", "good morning", "thanks", "ok"]
    return q.lower().strip() in small_talk

@app.get("/")
def home():
    return {"message": "RAG API is running"}


@app.post("/upload-pdf")
async def upload_pdf(
    file: UploadFile = File(...),
    user: dict = Depends(require_admin)
):

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    contents = await file.read()

    with open(file_path, "wb") as f:
        f.write(contents)

    print("Saved file at:", file_path)

    index_pdf(file_path)

    return {
        "message": "PDF saved + indexed",
        "uploaded_by": user["email"]
    }

@app.post("/query")
def query(payload: QueryRequest):

    q = payload.question
    history = payload.history

    if is_small_talk(q):
        return {"answer": "Hello! Ask me anything."}

    results = retrieve(q)
    context = build_context(results)

    if not context.strip():
        return {
            "answer": "I couldn't find relevant information in the documents."
        }

    prompt = f"""
Use only the context below.

Context:
{context}

Question:
{q}
"""

    messages = [
        {
            "role": "system",
            "content": "You are a strict RAG assistant. Use only the provided context."
        }
    ]

    messages.extend(history[-6:])

    messages.append(
        {
            "role": "user",
            "content": prompt
        }
    )

    response = ollama.chat(
        model=CHAT_MODEL,
        messages=messages
    )

    return {
        "answer": response["message"]["content"]
    }


@app.post("/signup")
def signup(payload: AuthRequest):
    existing_user = get_user(payload.email)

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    role = "admin" if len(users_db) == 0 else "user"

    user = create_user(
        email=payload.email,
        hashed_password=hash_password(payload.password),
        role=role,
    )

    token = create_access_token({"sub": user["email"]})

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user["role"],
    }


@app.post("/login")
def login(payload: AuthRequest):
    user = get_user(payload.email)

    if not user or not verify_password(payload.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": user["email"]})

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user["role"],
    }


@app.get("/me")
def me(user: dict = Depends(get_current_user)):
    return {
        "email": user["email"],
        "role": user["role"],
    }


@app.get("/documents")
def list_documents(user: dict = Depends(require_admin)):
    files = []

    for filename in os.listdir(UPLOAD_DIR):
        if filename.lower().endswith(".pdf"):
            file_path = os.path.join(UPLOAD_DIR, filename)
            files.append({
                "filename": filename,
                "size": os.path.getsize(file_path),
            })

    return {"documents": files}


@app.delete("/documents/{filename}")
def delete_document(filename: str, user: dict = Depends(require_admin)):
    file_path = os.path.join(UPLOAD_DIR, filename)

    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")

    os.remove(file_path)

    return {
        "deleted": True,
        "filename": filename
    }

@app.delete("/documents/{filename}")
def delete_document(filename: str, user: dict = Depends(require_admin)):
    file_path = os.path.join(UPLOAD_DIR, filename)

    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")

    delete_pdf_vectors(file_path)

    os.remove(file_path)

    return {
        "deleted": True,
        "filename": filename
    }

@app.post("/query-stream")
def query_stream(payload: QueryRequest):

    q = payload.question

    if is_small_talk(q):
        def greeting():
            yield "Hello! 👋 How can I help you today?"
            return StreamingResponse(greeting(), media_type="text/plain")
    history = payload.history

    results = retrieve(q)
    context = build_context(results)

    if not context.strip():
        def no_context():
            yield "I couldn't find relevant information in the documents."

        return StreamingResponse(no_context(), media_type="text/plain")

    prompt = f"""
Use only the context below.

Context:
{context}

Question:
{q}
"""

    messages = [
        {
            "role": "system",
            "content": "You are a strict RAG assistant. Use only the provided context."
        }
    ]

    messages.extend(history[-6:])

    messages.append(
        {
            "role": "user",
            "content": prompt
        }
    )

    def generate():
        for chunk in ollama.chat(
            model=CHAT_MODEL,
            messages=messages,
            stream=True
        ):
            text = chunk["message"]["content"]
            yield text

    return StreamingResponse(generate(), media_type="text/plain")