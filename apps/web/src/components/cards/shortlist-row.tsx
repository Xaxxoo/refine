"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { Avatar } from "@/components/photos/avatar";
import type { ShortlistPerson, ChipTier } from "@/data/types";

const tierGlyph = (tier: ChipTier) => {
  switch (tier) {
    case "nn":
      return <span className="w-[5px] h-[8px] rounded-[1px] bg-lamp-text" />;
    case "st":
      return (
        <span className="w-[5px] h-[8px] rounded-[1px] bg-lamp-text-3 relative overflow-hidden">
          <span className="absolute bottom-0 left-0 right-0 h-1/2 bg-lamp-text" />
        </span>
      );
    case "nh":
      return <span className="w-[5px] h-[8px] rounded-[1px] border border-dashed border-lamp-text-3" />;
  }
};

interface ShortlistRowProps {
  person: ShortlistPerson;
  index: number;
  onTap: () => void;
}

function TickUpRank({ target, delay, calm }: { target: number; delay: number; calm: boolean }) {
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) =>
    String(Math.round(v)).padStart(2, "0")
  );
  const [text, setText] = useState("00");

  useEffect(() => {
    if (calm) {
      setText(String(target).padStart(2, "0"));
      return;
    }
    const timeout = setTimeout(() => {
      const controls = animate(motionVal, target, {
        duration: 0.6,
        ease: [0.33, 1, 0.68, 1],
      });
      return () => controls.stop();
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [target, delay, calm, motionVal]);

  useEffect(() => {
    const unsubscribe = display.on("change", (v) => setText(v));
    return unsubscribe;
  }, [display]);

  return <>{text}</>;
}

export function ShortlistRow({ person, index, onTap }: ShortlistRowProps) {
  const { isCalm, spring, stagger } = useCalm();

  return (
    <motion.button
      className="w-full flex items-center gap-4 p-4 text-left"
      initial={isCalm ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...spring.settle,
        delay: index * stagger.rows,
      }}
      whileTap={isCalm ? undefined : { scale: 0.98 }}
      onClick={onTap}
    >
      {/* Rank — tick-up animation */}
      <span className="text-label text-lamp-text-3 w-6 text-right flex-shrink-0">
        <TickUpRank target={person.rank} delay={index * stagger.rows + 0.2} calm={isCalm} />
      </span>

      {/* Photo */}
      <div className="relative flex-shrink-0">
        <Avatar
          src={person.photos[0]?.url}
          alt={person.firstName}
          monogram={person.monogram}
          size={56}
        />
        {!person.seen && (
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-lamp-ember" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="text-display-m text-lamp-text truncate" style={{ fontSize: 20, lineHeight: "26px" }}>
            {person.firstName}
          </span>
          <span className="text-body-s text-lamp-text-3">{person.age}</span>
        </div>
        <p className="text-quote text-lamp-text-2 truncate" style={{ fontSize: 14, lineHeight: "20px" }}>
          {person.sharedWords}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center gap-1">
            {person.matchingChips.slice(0, 3).map((chip) => (
              <span key={chip.id} className="flex items-center">
                {tierGlyph(chip.tier)}
              </span>
            ))}
          </div>
          <span className="text-label text-lamp-text-3">
            {person.alignmentLabel}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
