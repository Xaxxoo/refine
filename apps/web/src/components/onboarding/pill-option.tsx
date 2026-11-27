"use client";

import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { cn } from "@/lib/utils";

interface PillOptionProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export function PillOption({ label, selected, onSelect }: PillOptionProps) {
  const { isCalm, spring } = useCalm();

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className={cn(
        "px-5 py-2.5 rounded-chip text-button border transition-colors min-h-[44px]",
        selected
          ? "bg-lamp-surface-3 text-lamp-text border-lamp-line-strong"
          : "bg-transparent text-lamp-text-2 border-lamp-line"
      )}
      whileTap={isCalm ? undefined : { scale: 0.97 }}
      transition={spring.snap}
    >
      {label}
    </motion.button>
  );
}
