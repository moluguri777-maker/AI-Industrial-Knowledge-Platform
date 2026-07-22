import { useState } from "react";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import { askQuestion } from "../services/api";

function ChatWindow(props) {
  console.log("ChatWindow props:", props);

  const { stats, setStats } = props;

  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Welcome! Upload maintenance manuals, SOPs or inspection reports and ask me anything.",
      sources: [],
    },
  ]);

  async function sendMessage(question) {
    if (!question.trim()) return;

    // Start loading
    setIsLoading(true);

    // Show user message immediately
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: question,
      },
    ]);

    // Update dashboard status
    if (typeof setStats === "function") {
      setStats((prev) => ({
        ...prev,
        status: "Thinking...",
      }));
    }

    try {
      const response = await askQuestion(question);

      // Update dashboard
      if (typeof setStats === "function") {
        setStats((prev) => ({
          ...prev,
          questions: prev.questions + 1,
          status: "AI Ready",
        }));
      }

      // Show AI response
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: response.data.answer,
          confidence: response.data.confidence,
          sources: response.data.sources || [],
        },
      ]);
    } catch (error) {
      console.error("Chat Error:", error);

      if (typeof setStats === "function") {
        setStats((prev) => ({
          ...prev,
          status: "Error",
        }));
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            error.response?.data?.answer ||
            "⚠️ The AI service is temporarily unavailable. Please try again later.",
          sources: [],
        },
      ]);

      if (typeof setStats === "function") {
        setTimeout(() => {
          setStats((prev) => ({
            ...prev,
            status: "AI Ready",
          }));
        }, 2000);
      }
    } finally {
      // Always stop loading
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 h-[550px] flex flex-col">
      <div className="border-b p-5">
        <h2 className="text-xl font-semibold text-slate-800">
          🤖 AI Copilot
        </h2>

        <p className="text-sm text-slate-500">
          Ask questions about your industrial documents
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((message, index) => (
          <MessageBubble
            key={index}
            sender={message.sender}
            text={message.text}
            confidence={message.confidence}
            sources={message.sources}
          />
        ))}
      </div>

      <ChatInput
        sendMessage={sendMessage}
        isLoading={isLoading}
      />
    </div>
  );
}

export default ChatWindow;