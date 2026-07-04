from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

import os
import ollama

from config import CHAT_MODEL
from ingest import index_pdf, delete_pdf_vectors
from rag import retrieve, build_context
from auth_utils import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    require_admin,
)
from users import create_user, get_user, users_db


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


SYSTEM_PROMPT = """
You are a helpful AI assistant.

If relevant context is provided, answer only from that context.

If no relevant context is available:
- Answer greetings and casual conversation naturally.
- If the user asks about the uploaded documents, say you couldn't find that information in the uploaded documents.

Never mention:
- sources
- chunks
- retrieval
- embeddings
- context
- metadata

Write naturally, as if speaking to a person.
Keep answers concise unless the user asks for more detail.
"""


class AuthRequest(BaseModel):
    email: str
    password: str


class QueryRequest(BaseModel):
    question: str
    history: list[dict] = []


def is_small_talk(q: str):
    text = q.lower().strip()

    small_talk = [
        "hello",
        "hi",
        "hey",
        "good morning",
        "good afternoon",
        "good evening",
        "thanks",
        "thank you",
        "ok",
        "okay",
    ]

    return text in small_talk


@app.get("/")
def home():
    return {"message": "RAG API is running"}


@app.post("/upload-pdf")
async def upload_pdf(
    file: UploadFile = File(...),
    user: dict = Depends(require_admin),
):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    contents = await file.read()

    with open(file_path, "wb") as f:
        f.write(contents)

    print("Saved file at:", file_path)

    index_pdf(file_path)

    return {
        "message": "PDF saved + indexed",
        "uploaded_by": user["email"],
    }


@app.post("/query")
def query(payload: QueryRequest):
    q = payload.question
    history = payload.history

    if is_small_talk(q):
        return {"answer": "Hello! 👋 How can I help you today?"}

    results = retrieve(q)
    context = build_context(results)

    if not context.strip():
        return {
            "answer": "I couldn't find relevant information in the documents."
        }

    prompt = f"""
Context:
{context}

Question:
{q}
"""

    messages = [
        {
            "role": "system",
            "content": SYSTEM_PROMPT,
        }
    ]

    messages.extend(history[-6:])

    messages.append(
        {
            "role": "user",
            "content": prompt,
        }
    )

    response = ollama.chat(
        model=CHAT_MODEL,
        messages=messages,
    )

    return {
        "answer": response["message"]["content"],
    }


@app.post("/query-stream")
def query_stream(payload: QueryRequest):
    q = payload.question
    history = payload.history

    if is_small_talk(q):
        def greeting():
            yield "Hello! 👋 How can I help you today?"

        return StreamingResponse(greeting(), media_type="text/plain")

    results = retrieve(q)
    context = build_context(results)

    if not context.strip():
        def general_chat():
            response = ollama.chat(
                model=CHAT_MODEL,
                messages=[
                    {
                        "role": "system",
                        "content": """
You are a friendly assistant.

Answer casual conversation naturally.
If the user asks about uploaded documents and there is no relevant document context, say:
"I couldn't find relevant information in the documents."

Keep answers short and natural.
""",
                    },
                    *history[-6:],
                    {
                        "role": "user",
                        "content": q,
                    },
                ],
                stream=True,
            )

            for chunk in response:
                yield chunk["message"]["content"]

        return StreamingResponse(general_chat(), media_type="text/plain")

    prompt = f"""
Context:
{context}

Question:
{q}
"""

    messages = [
        {
            "role": "system",
            "content": SYSTEM_PROMPT,
        }
    ]

    messages.extend(history[-6:])

    messages.append(
        {
            "role": "user",
            "content": prompt,
        }
    )

    def generate():
        for chunk in ollama.chat(
            model=CHAT_MODEL,
            messages=messages,
            stream=True,
        ):
            yield chunk["message"]["content"]

    return StreamingResponse(generate(), media_type="text/plain")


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
            files.append(
                {
                    "filename": filename,
                    "size": os.path.getsize(file_path),
                }
            )

    return {"documents": files}


@app.delete("/documents/{filename}")
def delete_document(filename: str, user: dict = Depends(require_admin)):
    file_path = os.path.join(UPLOAD_DIR, filename)

    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")

    delete_pdf_vectors(file_path)
    os.remove(file_path)

    return {
        "deleted": True,
        "filename": filename,
    }