import ollama

from rag import retrieve, build_context
from config import CHAT_MODEL

chat_history = []

SYSTEM_PROMPT = """
You are a strict RAG assistant.

Rules:
- Use ONLY the provided context.
- If context is empty, say you don't know.
- Do NOT invent facts.
- Keep answers short and factual.
- Always base answers on context.
- Do NOT say "According to Source..."
- Do NOT mention chunks.
- Do NOT explain your citation process.
- Keep the answer concise.
"""
while True:

    query = input("\nHow can i help you? ")

    if query.lower() == "exit":
        break

    results = retrieve(query)
    
    context = build_context(results)
    if not context.strip():
        print("\nAssistant: I don't have enough relevant reviews to answer that.")
        continue

    rag_prompt = f"""
Retrieved Reviews:

{context}

Question:
{query}
"""

    messages = [
        {
            "role": "system",
            "content": SYSTEM_PROMPT
        }
    ]

    messages.extend(chat_history)

    messages.append(
        {
            "role": "user",
            "content": rag_prompt
        }
    )

    response_content = ""

    print("\nAssistant: ", end="")

    for chunk in ollama.chat(
        model=CHAT_MODEL,
        messages=messages,
        stream=True
    ):

        text = chunk.message.content

        print(text, end="", flush=True)

        response_content += text

    print()

    chat_history.append(
        {
            "role": "user",
            "content": query
        }
    )

    chat_history.append(
        {
            "role": "assistant",
            "content": response_content
        }
    )