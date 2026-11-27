"use client";

import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { cn } from "@/lib/utils";

interface BubbleProps {
  text: string;
  isSender: boolean;
  status?: "sent" | "delivered" | "read";
  timestamp?: string;
  showTimestamp?: boolean;
}

export function Bubble({
  text,
  isSender,
  status,
  timestamp,
  showTimestamp = false,
}: BubbleProps) {
  const { isCalm, spring } = useCalm();

  return (
    <motion.div
      className={cn("flex", isSender ? "justify-end" : "justify-start")}
      initial={
        isCalm
          ? { opacity: 0 }
          : { opacity: 0, x: isSender ? 12 : -12 }
      }
      animate={{ opacity: 1, x: 0 }}
      transition={spring.settle}
    >
      <div
        className={cn(
          "max-w-[80%] px-4 py-2.5 text-body",
          isSender
            ? "bg-lamp-surface-3 text-lamp-text rounded-[20px] rounded-br-[6px]"
            : "bg-lamp-surface-2 text-lamp-text rounded-[20px] rounded-bl-[6px]"
        )}
      >
        <p>{text}</p>
        {showTimestamp && (
          <div className={cn("flex items-center gap-1 mt-1", isSender ? "justify-end" : "justify-start")}>
            <span className="text-caption text-lamp-text-3">{timestamp}</span>
            {isSender && status && <TickMark state={status} />}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TickMark({ state }: { state: "sent" | "delivered" | "read" }) {
  const color = state === "read" ? "text-lamp-text-2" : "text-lamp-text-3";
  return (
    <span className={cn("inline-flex", color)}>
      {state === "sent" && (
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7l3 3 5-6" />
        </svg>
      )}
      {(state === "delivered" || state === "read") && (
        <svg width="16" height="12" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 7l3 3 5-6" />
          <path d="M6 7l3 3 5-6" />
        </svg>
      )}
    </span>
  );
}
