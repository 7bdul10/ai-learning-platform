import { useState } from "react";
import axios from "axios";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userInput = input;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userInput },
    ]);

    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/chat", {
        message: userInput,
      });

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: res.data.reply },
      ]);
    } catch (err) {
      console.log("Chat Error:", err.response?.data || err.message);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "❌ Backend not responding",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50"
      >
        💬
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-0 right-0 w-80 h-[70vh] bg-white shadow-xl border flex flex-col z-50">

          {/* Header */}
          <div className="p-3 border-b flex justify-between items-center">
            <h2 className="font-bold">AI Tutor</h2>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-2 overflow-y-auto space-y-2 bg-gray-50">

            {messages.length === 0 && (
              <p className="text-gray-400 text-sm text-center mt-4">
                Ask me anything 📚
              </p>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded text-sm whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-blue-100 text-right ml-10"
                    : "bg-white border mr-10"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="text-gray-500 text-sm">
                AI is typing...
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-2 border-t flex gap-2">
            <input
              className="flex-1 border p-2 rounded text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-3 rounded"
            >
              ➤
            </button>
          </div>

        </div>
      )}
    </>
  );
}