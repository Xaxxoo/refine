"use client";

import { motion } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useCalm } from "@/lib/use-calm";
import type { ChipTier } from "@/data/types";

const chipVariants = cva(
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip text-button transition-colors min-h-[36px]",
  {
    variants: {
      tier: {
        nn: "bg-lamp-surface-3 text-lamp-text border border-lamp-line-strong",
        st: "bg-lamp-surface-3/50 text-lamp-text-2 border border-lamp-line",
        nh: "bg-transparent text-lamp-text-3 border border-dashed border-lamp-line",
      },
    },
    defaultVariants: {
      tier: "st",
    },
  }
);

const tierGlyphs: Record<ChipTier, React.ReactNode> = {
  nn: <span className="w-[6px] h-[10px] rounded-sm bg-lamp-text" />,
  st: (
    <span className="w-[6px] h-[10px] rounded-sm bg-lamp-text-3 relative overflow-hidden">
      <span className="absolute bottom-0 left-0 right-0 h-1/2 bg-lamp-text" />
    </span>
  ),
  nh: <span className="w-[6px] h-[10px] rounded-sm border border-dashed border-lamp-text-3" />,
};

interface ChipProps extends VariantProps<typeof chipVariants> {
  label: string;
  tier: ChipTier;
  confidence?: "high" | "low";
  onPress?: () => void;
  active?: boolean;
  className?: string;
}

export function Chip({
  label,
  tier,
  confidence = "high",
  onPress,
  active = false,
  className,
}: ChipProps) {
  const { isCalm, spring } = useCalm();

  return (
    <motion.button
      type="button"
      className={cn(
        chipVariants({ tier }),
        active && "ring-1 ring-lamp-ember",
        className
      )}
      onClick={onPress}
      whileTap={isCalm ? undefined : { scale: 0.97 }}
      transition={spring.snap}
      aria-label={`${label}, ${tier === "nn" ? "Non-negotiable" : tier === "st" ? "Strong" : "Nice to have"} priority${confidence === "low" ? ", low confidence" : ""}`}
    >
      {tierGlyphs[tier]}
      <span className="truncate">{label}</span>
      <span
        className={cn(
          "w-[5px] h-[5px] rounded-full flex-shrink-0",
          confidence === "high" ? "bg-lamp-text-2" : "bg-lamp-text-3/50"
        )}
        aria-hidden="true"
      />
    </motion.button>
  );
}
