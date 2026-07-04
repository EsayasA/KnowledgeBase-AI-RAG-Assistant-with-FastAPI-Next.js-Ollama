import ollama

from rag import retrieve, build_context
from config import CHAT_MODEL

chat_history = []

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