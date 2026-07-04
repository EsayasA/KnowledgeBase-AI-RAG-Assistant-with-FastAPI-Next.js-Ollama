"use client";

import { askQuestionStream } from "../lib/api";
import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! Ask me anything.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const question = input;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: question },
    ]);

    setInput("");
    setLoading(true);
    try {
  let assistantAnswer = "";

  await askQuestionStream(question, messages, (chunk) => {
    assistantAnswer += chunk;

    setMessages((prev) => {
      const withoutEmptyAssistant = prev.filter(
        (msg) => !(msg.role === "assistant" && msg.content === "")
      );

      const lastMessage = withoutEmptyAssistant[withoutEmptyAssistant.length - 1];

      if (lastMessage?.role === "assistant") {
        const updated = [...withoutEmptyAssistant];

        updated[updated.length - 1] = {
          role: "assistant",
          content: assistantAnswer,
        };

        return updated;
      }

      return [
        ...withoutEmptyAssistant,
        {
          role: "assistant",
          content: assistantAnswer,
        },
      ];
    });
  });
} catch {
  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content: "Backend not reachable. Please try again later.",
    },
  ]);
}

setLoading(false);
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full w-16 h-16 shadow-lg text-2xl z-50"
          aria-label="Open chat"
        >
          💬
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 w-[360px] h-[520px] bg-white border rounded-2xl shadow-2xl flex flex-col z-50">
          <div className="bg-blue-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <h2 className="font-semibold">Chat Assistant</h2>
            <button
              onClick={() => setOpen(false)}
              className="text-white"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg max-w-[80%] text-sm ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white ml-auto"
                    : "bg-white border text-black"
                }`}
              >
                {msg.content}
              </div>
            ))}

            {loading && (
              <div className="text-sm text-gray-500">
                Assistant is thinking...
              </div>
            ) }<div ref={bottomRef} />
          </div>

          <div className="p-3 border-t flex gap-2">
            <input
              className="flex-1 border rounded-lg p-2 text-sm"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-blue-600 text-white px-4 rounded-lg text-sm disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
