import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import ChatMessage from "./ChatMessage";
import EmptyState from "./EmptyState";

export default function ChatMessages({ messages, isLoading, onSelectPrompt }) {
  const endRef = useRef(null);

  // Keep the newest message in view
  useEffect(() => {
    if (messages.length > 0) endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isLoading]);

  if (messages.length === 0) return <EmptyState onSelectPrompt={onSelectPrompt} />;

  return (
    <div className="flex-1 py-6">
      <div aria-live="polite" className="space-y-8">
        {messages.map((message, index) => (
          <ChatMessage key={`${message.role}-${index}`} message={message} />
        ))}

        {isLoading && (
          <div className="flex items-center gap-4 text-muted">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg text-surface">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>Looking through your desk</span>
            <span aria-hidden="true" className="-ml-2 flex gap-1">
              {[0, 0.15, 0.3].map((delay) => (
                <span
                  key={delay}
                  className="think-dot h-1.5 w-1.5 rounded-full bg-current"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </span>
          </div>
        )}
      </div>
      <div ref={endRef} className="h-px scroll-mb-32" />
    </div>
  );
}
