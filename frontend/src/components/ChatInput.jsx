import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function ChatInput({ sendMessage, isLoading }) {
  const [question, setQuestion] = useState("");

  async function handleSend() {
    if (!question.trim() || isLoading) return;

    const currentQuestion = question;

    // Clear input immediately
    setQuestion("");

    // Send the saved question
    await sendMessage(currentQuestion);
  }

  return (
    <div className="border-t p-4 flex gap-3">
      <input
        value={question}
        disabled={isLoading}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          }
        }}
        className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
        placeholder={
          isLoading
            ? "AI is thinking..."
            : "Ask about your industrial documents..."
        }
      />

      <button
        disabled={isLoading}
        onClick={handleSend}
        className={`px-5 rounded-lg text-white transition flex items-center justify-center min-w-[110px]
          ${
            isLoading
              ? "bg-slate-400 cursor-not-allowed"
              : "bg-cyan-600 hover:bg-cyan-700"
          }`}
      >
        {isLoading ? "Thinking..." : <FaPaperPlane />}
      </button>
    </div>
  );
}

export default ChatInput;