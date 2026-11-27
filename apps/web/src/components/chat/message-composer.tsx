"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, ArrowUp } from "lucide-react";
import { useCalm } from "@/lib/use-calm";

interface MessageComposerProps {
  onSend: (text: string) => void;
  placeholder?: string;
}

export function MessageComposer({ onSend, placeholder = "Message..." }: MessageComposerProps) {
  const [text, setText] = useState("");
  const { isCalm, spring } = useCalm();
  const hasText = text.trim().length > 0;

  const handleSend = () => {
    if (!hasText) return;
    onSend(text.trim());
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-end gap-2 px-5 py-3 bg-lamp-bg border-t border-lamp-line">
      <button
        className="flex items-center justify-center w-10 h-10 rounded-full text-lamp-text-3"
        aria-label="Add attachment"
      >
        <Plus size={20} strokeWidth={1.5} />
      </button>

      <div className="flex-1 relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          className="w-full px-4 py-2.5 rounded-input bg-lamp-surface-3 text-body text-lamp-text placeholder:text-lamp-text-3 border border-lamp-line focus:border-lamp-line-strong focus:outline-none resize-none max-h-32"
          style={{ minHeight: 40 }}
        />
      </div>

      <motion.button
        className="flex items-center justify-center w-10 h-10 rounded-full bg-lamp-text text-lamp-bg"
        onClick={handleSend}
        whileTap={isCalm ? undefined : { scale: 0.95 }}
        transition={spring.snap}
        disabled={!hasText}
        style={{ opacity: hasText ? 1 : 0.4 }}
        aria-label="Send message"
      >
        <ArrowUp size={18} strokeWidth={2} />
      </motion.button>
    </div>
  );
}
