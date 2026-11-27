"use client";

import { cn } from "@/lib/utils";
import { Avatar } from "@/components/photos/avatar";
import type { Conversation } from "@/data/types";

function TickMark({ state }: { state: "sent" | "delivered" | "read" }) {
  const color = state === "read" ? "text-lamp-text-2" : "text-lamp-text-3";
  return (
    <span className={cn("inline-flex", color)}>
      {state === "sent" && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7l3 3 5-6" />
        </svg>
      )}
      {(state === "delivered" || state === "read") && (
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 7l3 3 5-6" />
          <path d="M6 7l3 3 5-6" />
        </svg>
      )}
    </span>
  );
}

interface ConversationRowProps {
  conversation: Conversation;
  onTap: () => void;
}

export function ConversationRow({ conversation, onTap }: ConversationRowProps) {
  const { person, lastMessage, lastMessageTime, unread, typing, tickState } =
    conversation;

  return (
    <button
      className="w-full flex items-center gap-3 px-5 py-3 text-left"
      onClick={onTap}
    >
      <Avatar
        src={person.photos[0]?.url}
        alt={person.firstName}
        monogram={person.monogram}
        size={48}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className={cn("text-title truncate", unread ? "text-lamp-text" : "text-lamp-text-2")}>
            {person.firstName}
          </span>
          <span className="text-caption text-lamp-text-3 flex-shrink-0 ml-2">
            {lastMessageTime}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          {!typing && <TickMark state={tickState} />}
          <p className={cn(
            "text-body-s truncate",
            typing ? "text-lamp-text-3 italic" : unread ? "text-lamp-text" : "text-lamp-text-3"
          )}>
            {typing ? "typing..." : lastMessage}
          </p>
        </div>
      </div>

      {unread && (
        <span className="w-2 h-2 rounded-full bg-lamp-ember flex-shrink-0" />
      )}
    </button>
  );
}
