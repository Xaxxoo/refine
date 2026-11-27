"use client";

import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  type DragOverEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { DraggableChip } from "@/components/chips/draggable-chip";
import { Chip } from "@/components/chips/chip";
import { useBriefStore } from "@/stores/brief-store";
import { extractedChips } from "@/data/mock-briefs";
import { useCalm } from "@/lib/use-calm";
import type { BriefChip, ChipTier } from "@/data/types";
import { toast } from "sonner";

const TIER_META: Record<
  ChipTier,
  { label: string; description: string }
> = {
  nn: {
    label: "NON-NEGOTIABLE",
    description: "We will only show people who match this.",
  },
  st: {
    label: "STRONG",
    description: "Strongly preferred but not a dealbreaker.",
  },
  nh: {
    label: "NICE TO HAVE",
    description: "A bonus, not a requirement.",
  },
};

const TIER_ORDER: ChipTier[] = ["nn", "st", "nh"];

/** Mock match estimate based on non-negotiables count */
function estimateMatches(nnCount: number): number {
  if (nnCount === 0) return 0;
  const estimates: Record<number, number> = {
    1: 48,
    2: 31,
    3: 19,
    4: 12,
    5: 7,
    6: 4,
    7: 2,
    8: 1,
    9: 1,
  };
  return estimates[nnCount] ?? 1;
}

export default function PrioritiesPage() {
  const router = useRouter();
  const { isCalm, spring: s, dur: d } = useCalm();
  const storeChips = useBriefStore((s) => s.chips);
  const storeMoveChip = useBriefStore((s) => s.moveChip);
  const storeSetChips = useBriefStore((s) => s.setChips);

  // Initialize chips from store or fallback to mock data
  const initialChips =
    storeChips.length > 0 ? storeChips : extractedChips;

  const [chips, setChips] = useState<BriefChip[]>(initialChips);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [confirmingChipId, setConfirmingChipId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // Group chips by tier
  const grouped = useMemo(() => {
    const groups: Record<ChipTier, BriefChip[]> = {
      nn: [],
      st: [],
      nh: [],
    };
    chips.forEach((chip) => {
      groups[chip.tier].push(chip);
    });
    return groups;
  }, [chips]);

  const nnCount = grouped.nn.length;
  const matchEstimate = estimateMatches(nnCount);

  const moveChip = useCallback(
    (chipId: string, newTier: ChipTier) => {
      const chip = chips.find((c) => c.id === chipId);
      if (!chip) return;

      const oldTier = chip.tier;

      // If promoting to non-negotiable, show confirmation
      if (newTier === "nn" && oldTier !== "nn") {
        setConfirmingChipId(chipId);

        // Apply the move
        setChips((prev) =>
          prev.map((c) => (c.id === chipId ? { ...c, tier: newTier } : c))
        );
        storeMoveChip(chipId, newTier);

        // Show undo toast
        toast("Promoted to Non-negotiable", {
          description: TIER_META.nn.description,
          action: {
            label: "Undo",
            onClick: () => {
              setChips((prev) =>
                prev.map((c) =>
                  c.id === chipId ? { ...c, tier: oldTier } : c
                )
              );
              storeMoveChip(chipId, oldTier);
            },
          },
          duration: 4000,
        });

        setTimeout(() => setConfirmingChipId(null), 2000);
        return;
      }

      setChips((prev) =>
        prev.map((c) => (c.id === chipId ? { ...c, tier: newTier } : c))
      );
      storeMoveChip(chipId, newTier);
    },
    [chips, storeMoveChip]
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  }, []);

  const handleDragOver = useCallback((_event: DragOverEvent) => {
    // Handled in dragEnd for simplicity
  }, []);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);

      if (!over) return;

      const activeChipId = String(active.id);
      const overId = String(over.id);

      // Check if dropped on a tier container
      if (TIER_ORDER.includes(overId as ChipTier)) {
        moveChip(activeChipId, overId as ChipTier);
        return;
      }

      // Dropped on another chip — move to that chip's tier
      const overChip = chips.find((c) => c.id === overId);
      if (overChip && overChip.id !== activeChipId) {
        moveChip(activeChipId, overChip.tier);
      }
    },
    [chips, moveChip]
  );

  const activeChip = useMemo(
    () => chips.find((c) => c.id === activeId) ?? null,
    [chips, activeId]
  );

  const handleConfirm = useCallback(() => {
    // Persist final chip arrangement
    storeSetChips(chips);
    router.push("/home");
  }, [chips, storeSetChips, router]);

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-8">
      {/* Header */}
      <motion.div
        initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={isCalm ? { duration: 0.2 } : s.settle}
        className="mb-8"
      >
        <h1 className="text-display-m text-lamp-text mb-2">
          Review &amp; prioritise
        </h1>
        <p className="text-body-s text-lamp-text-3">
          Drag chips between lanes to set priority. What really matters?
        </p>
      </motion.div>

      {/* DnD Context */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 space-y-6">
          {TIER_ORDER.map((tier, tierIdx) => {
            const tierChips = grouped[tier];
            const meta = TIER_META[tier];

            return (
              <motion.div
                key={tier}
                initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  isCalm
                    ? { duration: 0.2, delay: tierIdx * 0.05 }
                    : { delay: tierIdx * 0.1, ...s.settle }
                }
              >
                {/* Lane header */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-label text-lamp-text-3">
                    {meta.label}
                  </span>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-lamp-surface-3 text-caption text-lamp-text-2">
                    {tierChips.length}
                  </span>
                </div>

                {/* Droppable lane */}
                <SortableContext
                  id={tier}
                  items={tierChips.map((c) => c.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div
                    className="min-h-[52px] rounded-card bg-lamp-surface-1 border border-lamp-line p-3"
                    data-tier={tier}
                  >
                    {tierChips.length === 0 ? (
                      <p className="text-caption text-lamp-text-3 py-2 text-center">
                        Drag chips here
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {tierChips.map((chip) => (
                          <DraggableChip
                            key={chip.id}
                            id={chip.id}
                            label={chip.label}
                            tier={chip.tier}
                            confidence={chip.confidence}
                            active={confirmingChipId === chip.id}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </SortableContext>

                {/* Confirmation microcopy for NN lane */}
                <AnimatePresence>
                  {tier === "nn" && confirmingChipId && (
                    <motion.p
                      className="text-caption text-lamp-ember mt-2"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: d.quick }}
                    >
                      {meta.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Drag overlay */}
        <DragOverlay>
          {activeChip ? (
            <div className={isCalm ? "" : "scale-[1.05]"}>
              <Chip
                label={activeChip.label}
                tier={activeChip.tier}
                confidence={activeChip.confidence}
                className="elevation-3"
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Quick-move buttons (tap to cycle tiers) */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: d.base }}
      >
        <p className="text-caption text-lamp-text-3 mb-3">
          Tap a chip to cycle its priority, or drag between lanes.
        </p>
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <Chip
              key={`tap-${chip.id}`}
              label={chip.label}
              tier={chip.tier}
              confidence={chip.confidence}
              onPress={() => {
                const currentIdx = TIER_ORDER.indexOf(chip.tier);
                const nextTier = TIER_ORDER[(currentIdx + 1) % TIER_ORDER.length];
                moveChip(chip.id, nextTier);
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Match estimate counter */}
      <AnimatePresence>
        {nnCount > 0 && (
          <motion.div
            className="sticky bottom-24 mt-6 py-3 px-4 rounded-card bg-lamp-surface-2 border border-lamp-line flex items-center justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={isCalm ? { duration: 0.2 } : s.settle}
          >
            <span className="text-body-s text-lamp-text">
              Estimated{" "}
              <span className="text-lamp-ember font-medium">
                {matchEstimate}
              </span>{" "}
              {matchEstimate === 1 ? "person" : "people"} fit this
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA row */}
      <div className="mt-6 flex flex-col gap-3 items-center">
        <motion.button
          onClick={handleConfirm}
          className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center"
          whileTap={isCalm ? undefined : { scale: 0.97 }}
          transition={s.snap}
        >
          Confirm
        </motion.button>

        <button
          onClick={() => router.push("/describe")}
          className="text-body-s text-lamp-text-3 underline underline-offset-4"
        >
          Read again
        </button>
      </div>
    </div>
  );
}
