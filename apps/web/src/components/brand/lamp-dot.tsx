"use client";

import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";

type LampDotState = "idle" | "reading" | "done";

export function LampDot({ state = "idle" }: { state?: LampDotState }) {
  const { isCalm } = useCalm();

  return (
    <span className="relative inline-flex items-center justify-center w-3 h-3">
      {/* Outer ring */}
      <span className="absolute inset-0 rounded-full border border-lamp-ember/40" />
      {/* Inner dot */}
      <motion.span
        className="w-[6px] h-[6px] rounded-full bg-lamp-ember"
        animate={
          state === "reading" && !isCalm
            ? {
                scale: [1, 1.25, 1],
                opacity: [0.6, 1, 0.6],
              }
            : { scale: 1, opacity: state === "done" ? 1 : 0.8 }
        }
        transition={
          state === "reading" && !isCalm
            ? { duration: 2.4, ease: "easeInOut", repeat: Infinity }
            : { duration: 0.2 }
        }
      />
    </span>
  );
}
