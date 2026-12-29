"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiClient } from "@/api/client";
import ChatHeader from "@/components/ai/ChatHeader";
import ChatInput from "@/components/ai/ChatInput";
import ChatMessages from "@/components/ai/ChatMessages";

export default function AIPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasAutoSubmitted = useRef(false);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (messageText) => {
    const trimmed = messageText.trim();
    if (!trimmed || isLoading) return;

    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await apiClient.post("/ai/chat", { message: trimmed });
      setMessages((current) => [...current, { role: "assistant", content: response.data.answer || "" }]);
    } catch (err) {
      const content =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "MiniDesk couldn’t answer that. Try again.";
      setMessages((current) => [...current, { role: "assistant", content, failed: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  // A question typed on the dashboard arrives in the address and is sent once
  const initialMessage = searchParams.get("message")?.trim() || "";
  useEffect(() => {
    if (!initialMessage || hasAutoSubmitted.current) return;
    hasAutoSubmitted.current = true;
    handleSend(initialMessage);
  }, [initialMessage]);

  const handleNewChat = () => {
    setMessages([]);
    router.replace("/dashboard/ai");
  };

  return (
    <div className="mx-auto -mb-4 flex min-h-[calc(100dvh-5rem)] max-w-4xl flex-col sm:-mb-6 sm:min-h-[calc(100dvh-5.5rem)] lg:-mb-8 lg:min-h-[calc(100dvh-6rem)]">
      {messages.length > 0 && <ChatHeader onNewChat={handleNewChat} disabled={isLoading} />}
      <ChatMessages messages={messages} isLoading={isLoading} onSelectPrompt={handleSend} />
      <ChatInput value={input} onChange={setInput} onSend={() => handleSend(input)} disabled={isLoading} />
    </div>
  );
}
