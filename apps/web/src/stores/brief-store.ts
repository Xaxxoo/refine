import { create } from "zustand";
import type { BriefChip, ChipTier } from "@/data/types";

interface BriefState {
  text: string;
  chips: BriefChip[];

  setText: (text: string) => void;
  setChips: (chips: BriefChip[]) => void;
  moveChip: (chipId: string, newTier: ChipTier) => void;
  updateChipLabel: (chipId: string, newLabel: string) => void;
  removeChip: (chipId: string) => void;
  addChip: (chip: BriefChip) => void;
}

export const useBriefStore = create<BriefState>((set) => ({
  text: "",
  chips: [],

  setText: (text) => set({ text }),
  setChips: (chips) => set({ chips }),

  moveChip: (chipId, newTier) =>
    set((s) => ({
      chips: s.chips.map((c) =>
        c.id === chipId ? { ...c, tier: newTier } : c
      ),
    })),

  updateChipLabel: (chipId, newLabel) =>
    set((s) => ({
      chips: s.chips.map((c) =>
        c.id === chipId ? { ...c, label: newLabel } : c
      ),
    })),

  removeChip: (chipId) =>
    set((s) => ({
      chips: s.chips.filter((c) => c.id !== chipId),
    })),

  addChip: (chip) =>
    set((s) => ({
      chips: [...s.chips, chip],
    })),
}));
