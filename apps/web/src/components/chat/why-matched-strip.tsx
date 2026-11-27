"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface WhyMatchedStripProps {
  summary: string;
  details?: string;
}

export function WhyMatchedStrip({ summary, details }: WhyMatchedStripProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      onClick={() => setExpanded(!expanded)}
      className="w-full px-5 py-2 bg-lamp-surface-1 border-b border-lamp-line text-left"
    >
      <div className="flex items-center justify-between">
        <span className="text-body-s text-lamp-text-2 truncate">
          {summary}
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "text-lamp-text-3 flex-shrink-0 transition-transform",
            expanded && "rotate-180"
          )}
        />
      </div>
      <AnimatePresence>
        {expanded && details && (
          <motion.p
            className="text-caption text-lamp-text-3 mt-1"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {details}
          </motion.p>
        )}
      </AnimatePresence>
    </button>
  );
}
