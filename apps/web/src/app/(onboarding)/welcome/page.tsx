"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { LampWash } from "@/components/brand/lamp-wash";
import { useCalm } from "@/lib/use-calm";
import { spring, ease } from "@/lib/motion";

const HERO_TEXT = "Say who you are. Say who you\u2019re looking for.";
const CHAR_DELAY = 38; // ms per character

const CHIP_LABELS = ["God-fearing", "Lagos", "Wants marriage"];

type Phase = "typing" | "underline" | "chips" | "done";

export default function WelcomePage() {
  const router = useRouter();
  const { isCalm, dur: d } = useCalm();

  const [phase, setPhase] = useState<Phase>(isCalm ? "done" : "typing");
  const [charIndex, setCharIndex] = useState(isCalm ? HERO_TEXT.length : 0);
  const [showUnderlines, setShowUnderlines] = useState(isCalm);
  const [showChips, setShowChips] = useState(isCalm);
  const skipRef = useRef(false);

  // Typing animation
  useEffect(() => {
    if (isCalm || phase !== "typing") return;
    if (charIndex >= HERO_TEXT.length) {
      // Done typing, move to underline phase
      const timer = setTimeout(() => setPhase("underline"), 400);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      setCharIndex((i) => i + 1);
    }, CHAR_DELAY);
    return () => clearTimeout(timer);
  }, [charIndex, phase, isCalm]);

  // Underline phase
  useEffect(() => {
    if (phase !== "underline") return;
    setShowUnderlines(true);
    const timer = setTimeout(() => setPhase("chips"), 800);
    return () => clearTimeout(timer);
  }, [phase]);

  // Chips phase
  useEffect(() => {
    if (phase !== "chips") return;
    setShowChips(true);
    const timer = setTimeout(() => setPhase("done"), 600);
    return () => clearTimeout(timer);
  }, [phase]);

  // Skip animation on tap
  const handleSkip = useCallback(() => {
    if (phase === "done") return;
    skipRef.current = true;
    setCharIndex(HERO_TEXT.length);
    setShowUnderlines(true);
    setShowChips(true);
    setPhase("done");
  }, [phase]);

  const displayedText = HERO_TEXT.slice(0, charIndex);
  const showCursor = phase === "typing";

  return (
    <div
      className="relative flex flex-col min-h-screen px-6 pb-8 pt-16 overflow-hidden select-none"
      onClick={handleSkip}
    >
      {/* Lamp wash background */}
      <LampWash />

      {/* Eyebrow */}
      <motion.p
        className="text-label text-lamp-text-3 tracking-widest mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: d.base, delay: 0.1 }}
      >
        INWORDS &middot; LAGOS
      </motion.p>

      {/* Hero text with typing animation */}
      <div className="flex-1 flex flex-col justify-center -mt-20">
        <h1 className="text-display-xl text-lamp-text mb-8 max-w-[480px]">
          <span>{displayedText}</span>
          {showCursor && (
            <motion.span
              className="inline-block w-[3px] h-[0.85em] bg-lamp-ember ml-0.5 align-baseline"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
            />
          )}
        </h1>

        {/* Signature underline hint text */}
        <AnimatePresence>
          {showUnderlines && !showChips && (
            <motion.div
              className="flex flex-wrap gap-3 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: d.quick }}
            >
              {CHIP_LABELS.map((label, i) => (
                <motion.span
                  key={label}
                  className="text-display-m text-lamp-text relative inline-block"
                  initial={isCalm ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.09, duration: d.base }}
                >
                  {label}
                  <motion.span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-lamp-ember origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      delay: i * 0.09 + 0.1,
                      duration: d.base,
                      ease: ease.out,
                    }}
                  />
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chips emerging from underlined phrases */}
        <AnimatePresence>
          {showChips && (
            <motion.div
              className="flex flex-wrap gap-2.5 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: d.base }}
            >
              {CHIP_LABELS.map((label, i) => (
                <motion.span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-chip bg-lamp-surface-3 text-lamp-text text-button border border-lamp-line-strong"
                  initial={isCalm ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.06,
                    ...(isCalm ? { duration: 0.2 } : spring.settle),
                  }}
                >
                  <span className="w-[6px] h-[10px] rounded-sm bg-lamp-text" />
                  {label}
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA area */}
      <div className="flex flex-col items-center gap-4 mt-auto">
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            router.push("/signup");
          }}
          className="w-full max-w-[360px] h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center"
          initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={isCalm ? { duration: 0.2 } : { delay: 0.3, ...spring.settle }}
          whileTap={isCalm ? undefined : { scale: 0.97 }}
        >
          Begin
        </motion.button>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            /* Would navigate to login */
          }}
          className="text-body-s text-lamp-text-3 underline underline-offset-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: d.base }}
        >
          I have an account
        </motion.button>

        <motion.p
          className="text-caption text-lamp-text-3 mt-2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: d.base }}
        >
          For people looking for something real.
        </motion.p>
      </div>
    </div>
  );
}
