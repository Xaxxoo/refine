"use client";

import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";

interface ProgressBarProps {
  totalSteps: number;
  currentStep: number;
}

export function ProgressBar({ totalSteps, currentStep }: ProgressBarProps) {
  const { isCalm } = useCalm();

  return (
    <div className="flex gap-1.5 px-5 py-3" role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={totalSteps}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div key={i} className="flex-1 h-[1px] bg-lamp-line rounded-full overflow-hidden">
          {i <= currentStep && (
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: i === currentStep ? "var(--lamp-ember)" : "var(--lamp-text-3)" }}
              initial={isCalm ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.32, ease: [0.65, 0, 0.35, 1] }}
              layoutId={i === currentStep ? "progress-ember" : undefined}
            />
          )}
        </div>
      ))}
    </div>
  );
}
