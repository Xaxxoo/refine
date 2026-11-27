"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { LampDot } from "@/components/brand/lamp-dot";
import { Chip } from "@/components/chips/chip";
import { useBriefStore } from "@/stores/brief-store";
import { extractedChips, sampleBriefText } from "@/data/mock-briefs";
import { useCalm } from "@/lib/use-calm";
import { ease } from "@/lib/motion";
import type { BriefChip } from "@/data/types";

const GHOST_TEXTS = [
  "someone who is ambitious but gentle...",
  "a God-fearing man who lives in Lagos...",
  "a woman who values family above everything...",
  "someone who is driven, kind, and loves music...",
  "a partner who takes faith seriously...",
];

const DEBOUNCE_MS = 700;
const READ_DURATION_MS = 2400;

type Phase = "idle" | "reading" | "extracting" | "done";

export default function DescribePage() {
  const router = useRouter();
  const { isCalm, spring: s, dur: d, stagger: sg } = useCalm();
  const storeText = useBriefStore((s) => s.text);
  const storeChips = useBriefStore((s) => s.chips);
  const storeSetText = useBriefStore((s) => s.setText);
  const storeSetChips = useBriefStore((s) => s.setChips);

  const [text, setText] = useState(storeText || "");
  const [phase, setPhase] = useState<Phase>("idle");
  const [chips, setChips] = useState<BriefChip[]>(storeChips.length > 0 ? storeChips : []);
  const [activeChipId, setActiveChipId] = useState<string | null>(null);
  const [ghostIndex, setGhostIndex] = useState(0);
  const [showGhost, setShowGhost] = useState(true);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Cycle ghost text
  useEffect(() => {
    if (!showGhost) return;
    const interval = setInterval(() => {
      setGhostIndex((i) => (i + 1) % GHOST_TEXTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [showGhost]);

  // Hide ghost when user types
  useEffect(() => {
    if (text.length > 0) setShowGhost(false);
    else setShowGhost(true);
  }, [text]);

  // Debounced "reading" trigger
  const handleTextChange = useCallback(
    (newText: string) => {
      setText(newText);
      storeSetText(newText);

      // Reset any pending debounce
      if (debounceRef.current) clearTimeout(debounceRef.current);

      if (newText.trim().length < 20) {
        setPhase("idle");
        return;
      }

      // After user pauses typing for 700ms, start "reading"
      debounceRef.current = setTimeout(() => {
        setPhase("reading");
      }, DEBOUNCE_MS);
    },
    [storeSetText]
  );

  // Reading → extracting → done
  useEffect(() => {
    if (phase !== "reading") return;

    const timer = setTimeout(() => {
      setPhase("extracting");
    }, READ_DURATION_MS);

    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "extracting") return;

    // Mock: use the predefined extracted chips
    setChips(extractedChips);
    storeSetChips(extractedChips);

    const timer = setTimeout(() => {
      setPhase("done");
    }, extractedChips.length * 90 + 400);

    return () => clearTimeout(timer);
  }, [phase, storeSetChips]);

  // Build highlighted text with underlines
  const renderHighlightedText = useCallback(() => {
    if (phase !== "extracting" && phase !== "done") return null;
    if (chips.length === 0) return null;

    // Sort chips by sourceStart to build segments
    const sorted = [...chips].sort((a, b) => a.sourceStart - b.sourceStart);
    const sourceText = text || sampleBriefText;
    const segments: React.ReactNode[] = [];
    let lastEnd = 0;

    sorted.forEach((chip, i) => {
      // Text before this chip
      if (chip.sourceStart > lastEnd) {
        const before = sourceText.slice(lastEnd, chip.sourceStart);
        segments.push(
          <span key={`text-${i}`} className="text-lamp-text-2">
            {before}
          </span>
        );
      }

      // The underlined segment
      const isActive = activeChipId === chip.id;
      segments.push(
        <motion.span
          key={`chip-${chip.id}`}
          className="relative cursor-pointer"
          onClick={() =>
            setActiveChipId(activeChipId === chip.id ? null : chip.id)
          }
        >
          <span
            className={`transition-colors ${
              isActive ? "text-lamp-text" : "text-lamp-text-2"
            }`}
          >
            {chip.sourceText}
          </span>
          <motion.span
            className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left ${
              isActive ? "bg-lamp-ember" : "bg-lamp-ember/50"
            }`}
            initial={isCalm ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              delay: isCalm ? 0 : i * 0.09,
              duration: isCalm ? 0.2 : 0.4,
              ease: ease.out,
            }}
          />
        </motion.span>
      );

      lastEnd = chip.sourceEnd;
    });

    // Remaining text
    if (lastEnd < sourceText.length) {
      segments.push(
        <span key="text-end" className="text-lamp-text-3">
          {sourceText.slice(lastEnd)}
        </span>
      );
    }

    return segments;
  }, [phase, chips, text, activeChipId, isCalm]);

  const handleContinue = useCallback(() => {
    storeSetText(text);
    storeSetChips(chips);
    router.push("/priorities");
  }, [text, chips, storeSetText, storeSetChips, router]);

  const charCount = text.length;
  const hasExtracted = chips.length > 0 && (phase === "extracting" || phase === "done");

  // Count of chips that have matching text in the user's brief
  const unreadSegments = useMemo(() => {
    if (phase !== "done" || !text) return [];
    // Check which parts of the text aren't covered by any chip source range
    const sorted = [...chips].sort((a, b) => a.sourceStart - b.sourceStart);
    const gaps: Array<{ start: number; end: number }> = [];
    let lastEnd = 0;
    const sourceText = text || sampleBriefText;
    sorted.forEach((chip) => {
      if (chip.sourceStart > lastEnd) {
        const gapText = sourceText.slice(lastEnd, chip.sourceStart).trim();
        if (gapText.length > 30) {
          gaps.push({ start: lastEnd, end: chip.sourceStart });
        }
      }
      lastEnd = Math.max(lastEnd, chip.sourceEnd);
    });
    if (lastEnd < sourceText.length) {
      const gapText = sourceText.slice(lastEnd).trim();
      if (gapText.length > 30) {
        gaps.push({ start: lastEnd, end: sourceText.length });
      }
    }
    return gaps;
  }, [phase, text, chips]);

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-8">
      {/* Prompt */}
      <motion.h1
        className="text-display-l text-lamp-text mb-6"
        initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={isCalm ? { duration: 0.2 } : s.settle}
      >
        Who are you hoping to meet?
      </motion.h1>

      {/* Composer */}
      <motion.div
        className="relative mb-4"
        initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={isCalm ? { duration: 0.2, delay: 0.1 } : { delay: 0.15, ...s.settle }}
      >
        {/* Ghost text overlay */}
        <AnimatePresence mode="wait">
          {showGhost && (
            <motion.div
              key={ghostIndex}
              className="absolute inset-0 px-4 py-4 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-body text-lamp-text-3 italic">
                {GHOST_TEXTS[ghostIndex]}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          className="w-full min-h-[200px] bg-lamp-surface-2 rounded-card p-4 text-body text-lamp-text placeholder:text-transparent border border-lamp-line outline-none focus:border-lamp-ember/40 transition-colors resize-none"
          aria-label="Describe who you are looking for"
          maxLength={5000}
        />

        {/* Character counter */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            {phase === "reading" && (
              <motion.div
                className="flex items-center gap-1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: d.quick }}
              >
                <LampDot state="reading" />
                <span className="text-caption text-lamp-ember">Reading...</span>
              </motion.div>
            )}
            {phase === "done" && (
              <motion.div
                className="flex items-center gap-1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: d.quick }}
              >
                <LampDot state="done" />
                <span className="text-caption text-lamp-text-2">
                  Read {chips.length} things. Edit anything.
                </span>
              </motion.div>
            )}
          </div>
          <span className="text-label text-lamp-text-3">
            {charCount} / 5000
          </span>
        </div>
      </motion.div>

      {/* Extracted text with underlines (shown after reading) */}
      <AnimatePresence>
        {hasExtracted && (
          <motion.div
            className="bg-lamp-surface-1 rounded-card p-4 mb-4 text-body leading-relaxed"
            initial={isCalm ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={isCalm ? { duration: 0.2 } : { duration: 0.4, ease: ease.out }}
          >
            <p className="text-label text-lamp-text-3 mb-3">What we read</p>
            <div className="text-body-s leading-relaxed">
              {renderHighlightedText()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unread warning */}
      <AnimatePresence>
        {phase === "done" && unreadSegments.length > 0 && (
          <motion.p
            className="text-caption text-lamp-harmattan mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: d.quick }}
          >
            Some parts weren&rsquo;t read &mdash; rephrase?
          </motion.p>
        )}
      </AnimatePresence>

      {/* Extracted chips */}
      <AnimatePresence>
        {hasExtracted && (
          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: d.base }}
          >
            <p className="text-label text-lamp-text-3 mb-3">Extracted</p>
            <div className="flex flex-wrap gap-2">
              {chips.map((chip, i) => (
                <motion.div
                  key={chip.id}
                  initial={isCalm ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: isCalm ? 0 : i * sg.chips,
                    ...(isCalm ? { duration: 0.2 } : s.settle),
                  }}
                >
                  <Chip
                    label={chip.label}
                    tier={chip.tier}
                    confidence={chip.confidence}
                    active={activeChipId === chip.id}
                    onPress={() =>
                      setActiveChipId(
                        activeChipId === chip.id ? null : chip.id
                      )
                    }
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="mt-auto pt-6 flex flex-col gap-3">
        <motion.button
          onClick={handleContinue}
          disabled={chips.length === 0}
          className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
          whileTap={isCalm ? undefined : { scale: 0.97 }}
          transition={s.snap}
        >
          Continue
        </motion.button>

        <p className="text-caption text-lamp-text-3 text-center">
          We can misread. Edit anything.
        </p>
      </div>
    </div>
  );
}
