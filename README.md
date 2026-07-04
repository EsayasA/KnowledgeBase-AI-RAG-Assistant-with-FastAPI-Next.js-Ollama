# 📚 RAG Chatbot with PDF Knowledge Base

A full-stack **Retrieval-Augmented Generation (RAG)** application that allows administrators to upload PDF documents and enables users to ask natural language questions about those documents.

The project combines **FastAPI**, **Next.js**, **Ollama**, and **ChromaDB** to build a local AI assistant capable of semantic search over uploaded PDFs.


### Home

![Home](screenshots/home.png)

### Admin Dashboard

![Admin](screenshots/admin_dashbord.png)

### Upload PDFs

![Upload](screenshots/upload.png)


### Manage Documents

![Documents](screenshots/admin_mange.png)

### Chat

![Chat](screenshots/chatbot.png)

## ✨ Features

- 🔐 Admin authentication (Login & Signup)
- 📄 Upload one or multiple PDF documents
- 🧠 Automatic PDF text extraction
- ✂️ Document chunking with overlap
- 🔎 Semantic search using ChromaDB
- 📌 Similarity threshold filtering
- 📈 Custom reranking pipeline
- 💬 Streaming chatbot responses
- 🧠 Conversation memory
- 🗑 Delete uploaded PDFs and their vector embeddings
- 🎯 Local LLM inference using Ollama

---

# Architecture

```
                Admin
                  │
                  ▼
          Upload PDF(s)
                  │
                  ▼
          Text Extraction
             (PyMuPDF)
                  │
                  ▼
      Chunking + Overlap
                  │
                  ▼
     Ollama Embeddings
                  │
                  ▼
          ChromaDB Vector DB
                  │
                  ▼
         User asks question
                  │
                  ▼
         Query Embedding
                  │
                  ▼
         Vector Retrieval
                  │
                  ▼
      Similarity Filtering
                  │
                  ▼
      Custom Reranking
                  │
                  ▼
        Context Building
                  │
                  ▼
      Llama 3.1 (Ollama)
                  │
                  ▼
         Streaming Answer
```

---

# Tech Stack

## Backend

- Python
- FastAPI
- Ollama
- ChromaDB
- PyMuPDF
- JWT Authentication

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

---

# Project Structure

```
RAG/
│
├── rag-backend/
│   ├── main.py
│   ├── ingest.py
│   ├── rag.py
│   ├── config.py
│   └── ...
│
├── rag-frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── ...
│
└── README.md
```

---

# How It Works

### 1. Upload Documents

The administrator uploads one or more PDF documents.

---

### 2. Indexing

Each PDF is:

- parsed
- converted into text
- split into overlapping chunks
- embedded using Ollama
- stored inside ChromaDB

---

### 3. Retrieval

When a user asks a question:

- the query is embedded
- similar chunks are retrieved
- irrelevant chunks are removed using a similarity threshold
- retrieved chunks are reranked
- context is sent to the LLM

---

### 4. Generation

Llama 3.1 generates an answer using only the retrieved context.

Responses are streamed live to the frontend.

---

# Installation

## Backend

```bash
cd rag-backend

pip install -r requirements.txt

uvicorn main:app --reload
```

---

## Frontend

```bash
cd rag-frontend

npm install

npm run dev
```

---

## Start Ollama

```bash
ollama serve
```

Download the required models:

```bash
ollama pull llama3.1
ollama pull nomic-embed-text
```

---

# Future Improvements

- Hybrid Search (BM25 + Vector Search)
- Cross-Encoder Reranker
- Document citations in responses
- Multi-document collections
- Support for DOCX and TXT
- User document permissions
- Conversation persistence

---

# Demo

> Upload PDF → Ask Questions → Get Context-Aware AI Answers

---

# Skills Demonstrated

- Retrieval-Augmented Generation (RAG)
- Semantic Search
- Vector Databases
- Local LLM Deployment
- FastAPI
- Next.js
- React
- TypeScript
- ChromaDB
- Ollama
- JWT Authentication
- PDF Processing
- Streaming Responses
