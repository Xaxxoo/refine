"use client";

import { useState, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { useCalm } from "@/lib/use-calm";
import { PhotoCard } from "@/components/photos/photo-card";
import { Chip } from "@/components/chips/chip";
import { ChipRow } from "@/components/chips/chip-row";
import { EvidenceSheet } from "@/components/sheets/evidence-sheet";
import { SafetySheet } from "@/components/sheets/safety-sheet";
import { InterestSheet } from "@/components/sheets/interest-sheet";
import { shortlistPeople } from "@/data/mock-users";

export default function DossierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { isCalm, spring, dur } = useCalm();

  const person = shortlistPeople.find((p) => p.id === id) ?? shortlistPeople[0];
  const [photoIndex, setPhotoIndex] = useState(0);
  const [photoDirection, setPhotoDirection] = useState(0);
  const [evidenceOpen, setEvidenceOpen] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);
  const [interestOpen, setInterestOpen] = useState(false);
  const [passing, setPassing] = useState(false);

  const goToPhoto = useCallback(
    (next: number) => {
      if (next === photoIndex) return;
      setPhotoDirection(next > photoIndex ? 1 : -1);
      setPhotoIndex(next);
    },
    [photoIndex]
  );

  const handlePass = useCallback(() => {
    setPassing(true);
    toast(`Passed on ${person.firstName}`, {
      action: { label: "Undo", onClick: () => {} },
      duration: 4000,
    });
    setTimeout(() => router.back(), 400);
  }, [person.firstName, router]);

  /** Parallax photo transition variants */
  const photoVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 1.05,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
      scale: 0.98,
    }),
  };

  return (
    <motion.div
      className="relative min-h-screen"
      animate={passing ? { x: "-100%", opacity: 0 } : { x: 0, opacity: 1 }}
      transition={passing ? { duration: 0.35, ease: [0.33, 1, 0.68, 1] } : { duration: 0 }}
    >
      {/* Photo hero with parallax pager */}
      <motion.div
        layoutId={`photo-${person.id}`}
        transition={spring.soft}
        className="relative"
      >
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "3/4" }}>
          <AnimatePresence mode="popLayout" custom={photoDirection}>
            <motion.div
              key={`photo-${photoIndex}`}
              custom={photoDirection}
              variants={isCalm ? undefined : photoVariants}
              initial={isCalm ? { opacity: 0 } : "enter"}
              animate={isCalm ? { opacity: 1 } : "center"}
              exit={isCalm ? { opacity: 0 } : "exit"}
              transition={isCalm ? { duration: 0.2 } : { duration: 0.45, ease: [0.33, 1, 0.68, 1] }}
              className="absolute inset-0"
            >
              <PhotoCard
                src={person.photos[photoIndex]?.url}
                alt={person.firstName}
                aspectRatio="3/4"
              />
            </motion.div>
          </AnimatePresence>

          {/* Photo pager indicator */}
          <div className="absolute top-3 left-5 right-5 flex gap-1 z-10">
            {person.photos.map((_, i) => (
              <div
                key={i}
                className="flex-1 h-[1px] rounded-full overflow-hidden bg-white/20"
              >
                {i <= photoIndex && (
                  <motion.div
                    className="h-full bg-white/80 rounded-full"
                    layoutId={i === photoIndex ? "photo-indicator" : undefined}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Photo navigation zones */}
          <div className="absolute inset-0 flex z-10">
            <button
              className="flex-1"
              onClick={() => goToPhoto(Math.max(0, photoIndex - 1))}
              aria-label="Previous photo"
            />
            <button
              className="flex-1"
              onClick={() => goToPhoto(Math.min(person.photos.length - 1, photoIndex + 1))}
              aria-label="Next photo"
            />
          </div>

          {/* Name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
            <motion.div
              initial={isCalm ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: dur.base }}
            >
              <div className="flex items-baseline gap-3">
                <h1 className="text-display-xl text-lamp-text">{person.firstName}</h1>
                <span className="text-display-m text-lamp-text-2">{person.age}</span>
              </div>
              <motion.div
                className="hairline-strong my-2"
                style={{ height: 1, backgroundColor: "rgba(244,238,228,0.20)" }}
                initial={isCalm ? {} : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.35, duration: dur.slow, ease: [0.65, 0, 0.35, 1] }}
              />
              <p className="text-body text-lamp-text-2">{person.bio}</p>
              <p className="text-caption text-lamp-text-3 mt-1">{person.location}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Why you match strip */}
      <button
        onClick={() => setEvidenceOpen(true)}
        className="w-full flex items-center justify-between px-5 py-3 bg-lamp-surface-1 border-y border-lamp-line"
      >
        <span className="text-body-s text-lamp-text-2">
          Why you match · {person.evidence.length}
        </span>
        <span className="text-body-s text-lamp-text-3">
          Differences · {person.differences.length}
        </span>
      </button>

      {/* Their words */}
      <div className="px-5 py-6">
        <span className="text-label text-lamp-text-3 block mb-3">IN THEIR WORDS</span>
        <p className="text-quote text-lamp-text-2">
          &ldquo;{person.bio}&rdquo;
        </p>
      </div>

      <div className="hairline mx-5" />

      {/* What you asked for */}
      <div className="py-6">
        <span className="text-label text-lamp-text-3 block mb-3 px-5">WHAT YOU ASKED FOR</span>
        <ChipRow>
          {person.matchingChips.map((chip) => (
            <Chip key={chip.id} label={chip.label} tier={chip.tier} confidence={chip.confidence} />
          ))}
        </ChipRow>
      </div>

      <div className="hairline mx-5" />

      {/* Actions */}
      <div className="flex items-center justify-between px-5 py-6">
        <button
          onClick={handlePass}
          className="text-body text-lamp-text-2 py-3 px-6"
        >
          Pass
        </button>
        <button
          onClick={() => setInterestOpen(true)}
          className="py-3 px-8 rounded-button bg-lamp-text text-lamp-bg text-button"
        >
          Express interest
        </button>
        <button
          onClick={() => setSafetyOpen(true)}
          className="p-3 text-lamp-text-3"
          aria-label="More options"
        >
          <MoreHorizontal size={20} strokeWidth={1.5} />
        </button>
      </div>

      {/* Sheets */}
      <EvidenceSheet
        open={evidenceOpen}
        onOpenChange={setEvidenceOpen}
        evidence={person.evidence}
        differences={person.differences}
      />
      <SafetySheet
        open={safetyOpen}
        onOpenChange={setSafetyOpen}
        personName={person.firstName}
        onBlock={() => router.back()}
        onReport={() => {}}
      />
      <InterestSheet
        open={interestOpen}
        onOpenChange={setInterestOpen}
        personName={person.firstName}
        suggestion={`I noticed we both ${person.sharedWords.toLowerCase()}`}
        onSend={() => router.push(`/match/${person.id}`)}
      />
    </motion.div>
  );
}
