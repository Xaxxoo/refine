export const spring = {
  settle: { type: "spring" as const, stiffness: 260, damping: 30, mass: 1 },
  soft: { type: "spring" as const, stiffness: 170, damping: 26, mass: 1 },
  snap: { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.9 },
  drag: { type: "spring" as const, stiffness: 300, damping: 28, mass: 1 },
  bloom: { type: "spring" as const, duration: 0.9, bounce: 0 },
} as const;

export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  in: [0.4, 0, 1, 1] as const,
} as const;

export const dur = {
  instant: 0.12,
  quick: 0.2,
  base: 0.32,
  slow: 0.52,
  scene: 0.9,
} as const;

export const stagger = {
  chips: 0.06,
  rows: 0.08,
  evidence: 0.45,
} as const;

// Reduced motion variants
export const calmSpring = {
  settle: { duration: 0.2, ease: "linear" as const },
  soft: { duration: 0.2, ease: "linear" as const },
  snap: { duration: 0.2, ease: "linear" as const },
  drag: { duration: 0.2, ease: "linear" as const },
  bloom: { duration: 0.2, ease: "linear" as const },
} as const;

export const calmDur = {
  instant: 0.2,
  quick: 0.2,
  base: 0.2,
  slow: 0.2,
  scene: 0.2,
} as const;
