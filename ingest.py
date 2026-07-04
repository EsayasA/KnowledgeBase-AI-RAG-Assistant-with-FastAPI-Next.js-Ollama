import fitz
import chromadb
import ollama
from config import EMBED_MODEL, CHROMA_PATH, COLLECTION_NAME

client = chromadb.PersistentClient(path=CHROMA_PATH)
collection = client.get_or_create_collection(COLLECTION_NAME)


def chunk_text(text, chunk_size=500, overlap=100):
    words = text.split()

    chunks = []
    start = 0

    while start < len(words):
        end = start + chunk_size
        chunk = " ".join(words[start:end])

        if chunk.strip():
            chunks.append(chunk)

        start += chunk_size - overlap

    return chunks


def extract_text(pdf_path):
    doc = fitz.open(pdf_path)

    pages = []
    for i, page in enumerate(doc):
        pages.append({"page": i, "text": page.get_text()})

    return pages


def index_pdf(pdf_path):

    pages = extract_text(pdf_path)

    doc_id = 0

    for page in pages:
        chunks = chunk_text(page["text"])

        for chunk_num, chunk in enumerate(chunks):

            embedding = ollama.embed(
                model=EMBED_MODEL,
                input=chunk
            )["embeddings"][0]

            collection.upsert(
                ids=[f"{pdf_path}_{doc_id}"],
                documents=[chunk],
                embeddings=[embedding],
                metadatas=[{
                    "source": pdf_path,
                    "page": page["page"] + 1,
                    "chunk": chunk_num
                }]
            )

            doc_id += 1



def delete_pdf_vectors(pdf_path):
    collection.delete(
        where={
            "source": pdf_path
        }
    )