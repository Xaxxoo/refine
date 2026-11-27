"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Chip } from "./chip";
import type { ChipTier } from "@/data/types";

interface DraggableChipProps {
  id: string;
  label: string;
  tier: ChipTier;
  confidence?: "high" | "low";
  onPress?: () => void;
  active?: boolean;
}

export function DraggableChip({
  id,
  label,
  tier,
  confidence,
  onPress,
  active,
}: DraggableChipProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : "auto" as const,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Chip
        label={label}
        tier={tier}
        confidence={confidence}
        onPress={onPress}
        active={active}
        className={isDragging ? "elevation-3 scale-[1.04]" : ""}
      />
    </div>
  );
}
