"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

interface InAppChatProps {
  conversationId: string;
  currentUserId: string;
  otherUserName: string;
  otherUserEmoji?: string;
  onClose?: () => void;
  embedded?: boolean;
}

export default function InAppChat({
  conversationId,
  currentUserId,
  otherUserName,
  otherUserEmoji = "🏡",
  onClose,
  embedded = false,
}: InAppChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      senderId: "other",
      text: `Hi! Thanks for reaching out to ${otherUserName}. How can I help you?`,
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      senderId: currentUserId,
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    // Mock auto-reply after 1.5s
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          senderId: "other",
          text: "Thanks for your message! I'll get back to you shortly.",
          timestamp: new Date(),
        },
      ]);
    }, 1500);
  };

  const container = (
    <div className={`flex flex-col ${embedded ? "h-80" : "h-full"} bg-white border-2 border-bark ${embedded ? "" : "shadow-hard"}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-cream border-b-2 border-bark shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">{otherUserEmoji}</span>
          <div>
            <p className="text-sm font-display font-semibold text-bark">{otherUserName}</p>
            <p className="text-xs text-muted font-body">No contact info shared</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-muted hover:text-bark text-lg">
            ✕
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isMine = msg.senderId === currentUserId;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] px-3 py-2 text-sm font-body border-2 border-bark ${
                    isMine
                      ? "bg-amber text-white shadow-hard-sm"
                      : "bg-sand text-bark shadow-hard-sand"
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className={`text-xs mt-1 ${isMine ? "text-white/70" : "text-muted"}`}>
                    {msg.timestamp.toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex border-t-2 border-bark shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Type a message..."
          className="flex-1 px-4 py-3 text-sm font-body text-bark bg-white focus:outline-none placeholder:text-muted"
        />
        <button
          onClick={send}
          disabled={!input.trim()}
          className="px-5 py-3 bg-amber text-white text-sm font-body font-medium border-l-2 border-bark hover:bg-bark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Send →
        </button>
      </div>
    </div>
  );

  if (embedded) return container;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end sm:p-4 bg-bark/40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="w-full sm:w-96 h-[500px]"
      >
        {container}
      </motion.div>
    </div>
  );
}
