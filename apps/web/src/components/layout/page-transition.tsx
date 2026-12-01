"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCalm } from "@/lib/use-calm";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isCalm, spring, dur } = useCalm();

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={pathname}
        initial={isCalm ? { opacity: 0 } : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={isCalm ? { opacity: 0 } : { opacity: 0, x: -24 }}
        transition={
          isCalm
            ? { duration: dur.base }
            : { duration: dur.quick, ease: [0.22, 1, 0.36, 1] }
        }
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
