"use client";

import { useState, useRef, useEffect, use, useCallback } from "react";
import { ScreenHeader } from "@/components/layout/screen-header";
import { Bubble } from "@/components/chat/bubble";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { WhyMatchedStrip } from "@/components/chat/why-matched-strip";
import { MessageComposer } from "@/components/chat/message-composer";
import { conversations, messages as allMessages } from "@/data/mock-conversations";
import type { Message } from "@/data/types";

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const scrollRef = useRef<HTMLDivElement>(null);

  const conversation = conversations.find((c) => c.id === id) ?? conversations[0];
  const person = conversation.person;

  const threadMessages = allMessages.filter((m) => m.conversationId === id);
  const [messages, setMessages] = useState<Message[]>(threadMessages);
  const [showTyping, setShowTyping] = useState(false);

  const currentUserId = "current-user";

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, showTyping, scrollToBottom]);

  const handleSend = (text: string) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: id,
      senderId: currentUserId,
      text,
      timestamp: new Date().toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
    };
    setMessages((prev) => [...prev, newMsg]);

    // Mock auto-reply after delay
    setShowTyping(true);
    setTimeout(() => {
      setShowTyping(false);
      const reply: Message = {
        id: `msg-${Date.now() + 1}`,
        conversationId: id,
        senderId: person.id,
        text: "That sounds great! Let me think about it.",
        timestamp: new Date().toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" }),
        status: "delivered",
      };
      setMessages((prev) => [...prev, reply]);
    }, 2500);
  };

  // Group messages by date
  const groupedDates = new Map<string, Message[]>();
  messages.forEach((msg) => {
    const dateKey = "Today";
    if (!groupedDates.has(dateKey)) groupedDates.set(dateKey, []);
    groupedDates.get(dateKey)!.push(msg);
  });

  return (
    <div className="flex flex-col h-screen">
      <ScreenHeader
        title={person.firstName}
        showBack
        rightActions={
          <span className="w-2 h-2 rounded-full bg-lamp-sage" aria-label="Online" />
        }
      />

      <WhyMatchedStrip
        summary={`You both value faith and want marriage`}
        details="Based on what you both wrote in your briefs. You share 4 priorities."
      />

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
        {Array.from(groupedDates.entries()).map(([date, msgs]) => (
          <div key={date}>
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 hairline" />
              <span className="text-label text-lamp-text-3">{date}</span>
              <div className="flex-1 hairline" />
            </div>
            <div className="space-y-3">
              {msgs.map((msg, i) => (
                <Bubble
                  key={msg.id}
                  text={msg.text}
                  isSender={msg.senderId === currentUserId}
                  status={msg.status}
                  timestamp={msg.timestamp}
                  showTimestamp={i === msgs.length - 1 || msgs[i + 1]?.senderId !== msg.senderId}
                />
              ))}
            </div>
          </div>
        ))}
        {showTyping && <TypingIndicator />}
      </div>

      <MessageComposer onSend={handleSend} placeholder={`Message ${person.firstName}...`} />
    </div>
  );
}
