import chromadb
import ollama

from config import (
    EMBED_MODEL,
    CHROMA_PATH,
    COLLECTION_NAME,
    TOP_K,
    MAX_DISTANCE,
    RETRIEVE_K,
    RERANK_TOP_K,
)

client = chromadb.PersistentClient(
    path=CHROMA_PATH
)

collection = client.get_collection(
    COLLECTION_NAME
)


def retrieve(query):

    query_embedding = ollama.embed(
        model=EMBED_MODEL,
        input=query
    )["embeddings"][0]

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=RETRIEVE_K,
        include=["documents", "metadatas", "distances"]
    )

    filtered_docs = []
    filtered_meta = []
    filtered_distances = []

    docs = results["documents"][0]
    metas = results["metadatas"][0]
    distances = results["distances"][0]

    for doc, meta, distance in zip(docs, metas, distances):

        if distance <= MAX_DISTANCE:
            filtered_docs.append(doc)
            filtered_meta.append(meta)
            filtered_distances.append(distance)
    reranked = rerank_results(
    query,
    filtered_docs,
    filtered_meta,
    filtered_distances
)
    return {
    "documents": [item["document"] for item in reranked],
    "metadatas": [item["metadata"] for item in reranked],
    "distances": [item["distance"] for item in reranked],
}
def build_context(results):
    docs = results["documents"]
    metas = results["metadatas"]

    if not docs:
        return ""

    context_parts = []

    for i, doc in enumerate(docs):
        meta = metas[i]

        source = meta.get("source", "unknown")
        page = meta.get("page", "unknown")
        chunk = meta.get("chunk", "unknown")

        context_parts.append(
            f"""
[Source {i + 1}]
File: {source}
Page: {page}
Chunk: {chunk}

Content:
{doc}
"""
        )

    return "\n\n".join(context_parts)

def rerank_results(query, docs, metas, distances):
    query_words = set(query.lower().split())

    scored = []

    for doc, meta, distance in zip(docs, metas, distances):
        doc_words = set(doc.lower().split())

        keyword_overlap = len(query_words.intersection(doc_words))

        score = keyword_overlap - distance

        scored.append({
            "document": doc,
            "metadata": meta,
            "distance": distance,
            "score": score,
        })

    scored.sort(key=lambda x: x["score"], reverse=True)

    return scored[:RERANK_TOP_K]