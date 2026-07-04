"use client";

import { useEffect, useRef, useState } from "react";
import { askQuestionStream } from "../lib/api";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! Ask me anything about the knowledge base.",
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

    const question = input.trim();
    const history = [...messages];

    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");
    setLoading(true);

    try {
      let assistantAnswer = "";

      await askQuestionStream(question, history, (chunk) => {
        assistantAnswer += chunk;

        setMessages((prev) => {
          const last = prev[prev.length - 1];

          if (last?.role === "assistant") {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: "assistant",
              content: assistantAnswer,
            };
            return updated;
          }

          return [...prev, { role: "assistant", content: assistantAnswer }];
        });
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I couldn't reach the backend. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="chat-launcher"
          aria-label="Open chat"
        >
          💬
        </button>
      )}

      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <div>
              <h2>Knowledge Assistant</h2>
              <p>Ask questions from uploaded documents</p>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="chat-close"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={
                  msg.role === "user"
                    ? "chat-row chat-row-user"
                    : "chat-row chat-row-assistant"
                }
              >
                <div
                  className={
                    msg.role === "user"
                      ? "chat-bubble chat-bubble-user"
                      : "chat-bubble chat-bubble-assistant"
                  }
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-row chat-row-assistant">
                <div className="chat-typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="chat-input-area">
            <input
              className="chat-input"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="chat-send"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}