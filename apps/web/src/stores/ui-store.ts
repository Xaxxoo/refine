import { create } from "zustand";

interface UIState {
  reduceMotion: boolean;
  toggleReduceMotion: () => void;
  theme: "dark" | "light";
  setTheme: (t: "dark" | "light") => void;
}

export const useUIStore = create<UIState>((set) => ({
  reduceMotion: false,
  toggleReduceMotion: () => set((s) => ({ reduceMotion: !s.reduceMotion })),
  theme: "dark",
  setTheme: (theme) => set({ theme }),
}));
