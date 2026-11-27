"use client";

import { useEffect, useState } from "react";
import { useUIStore } from "@/stores/ui-store";
import { spring, calmSpring, dur, calmDur, stagger } from "./motion";

export function useCalm() {
  const reduceMotion = useUIStore((s) => s.reduceMotion);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isCalm = reduceMotion || prefersReduced;

  return {
    isCalm,
    spring: isCalm ? calmSpring : spring,
    dur: isCalm ? calmDur : dur,
    stagger: isCalm ? { chips: 0, rows: 0, evidence: 0 } : stagger,
    distance: isCalm ? 0 : 1,
  };
}
