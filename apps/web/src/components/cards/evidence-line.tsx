"use client";

import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { cn } from "@/lib/utils";
import type { EvidenceLine as EvidenceLineType } from "@/data/types";

function EvidenceTick({ type }: { type: "match" | "difference" | "unknown" }) {
  const { isCalm } = useCalm();

  if (type === "match") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0">
        <motion.path
          d="M4 9l3.5 3.5L14 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-lamp-text"
          initial={isCalm ? {} : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0">
      <circle
        cx="9"
        cy="9"
        r="4"
        stroke="currentColor"
        strokeWidth="1.5"
        className={type === "difference" ? "text-lamp-harmattan" : "text-lamp-text-3"}
        strokeDasharray={type === "unknown" ? "3 3" : undefined}
      />
    </svg>
  );
}

interface EvidenceLineProps {
  line: EvidenceLineType;
  index: number;
}

export function EvidenceLine({ line, index }: EvidenceLineProps) {
  const { isCalm, spring, stagger } = useCalm();

  const delay =
    line.type === "match"
      ? index * stagger.evidence
      : index * 0.25;

  return (
    <motion.div
      className="flex gap-3 py-3"
      initial={isCalm ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring.settle, delay }}
    >
      <EvidenceTick type={line.type} />
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-body",
          line.type === "difference" ? "text-lamp-harmattan" : "text-lamp-text"
        )}>
          {line.title}
        </p>
        <p className="text-body-s text-lamp-text-3 mt-0.5">{line.detail}</p>
        {line.sourceQuote && (
          <motion.p
            className="text-quote text-lamp-text-3 mt-1"
            style={{ fontSize: 14, lineHeight: "20px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.15 }}
          >
            you wrote: &ldquo;{line.sourceQuote}&rdquo;
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
