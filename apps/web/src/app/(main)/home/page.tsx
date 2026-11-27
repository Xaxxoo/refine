"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { LampWash } from "@/components/brand/lamp-wash";
import { ShortlistRow } from "@/components/cards/shortlist-row";
import { shortlistPeople } from "@/data/mock-users";

export default function HomePage() {
  const router = useRouter();
  const { isCalm, dur } = useCalm();
  const [people] = useState(shortlistPeople);

  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="relative min-h-screen">
      <LampWash />

      <div className="px-5 pt-14 pb-6">
        <motion.span
          className="text-label text-lamp-text-3 block mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: dur.base }}
        >
          {today.toUpperCase()}
        </motion.span>
        <motion.h1
          className="text-display-l text-lamp-text mb-1"
          initial={isCalm ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: dur.slow }}
        >
          Your shortlist
        </motion.h1>
        <motion.p
          className="text-caption text-lamp-text-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: dur.base }}
        >
          {people.length} people this week
        </motion.p>
      </div>

      <div className="hairline mx-5" />

      <div role="list" aria-label="Your shortlist">
        {people.map((person, i) => (
          <div key={person.id} role="listitem">
            <ShortlistRow
              person={person}
              index={i}
              onTap={() => router.push(`/dossier/${person.id}`)}
            />
            {i < people.length - 1 && <div className="hairline mx-5" />}
          </div>
        ))}
      </div>

      {/* Finite end state */}
      <motion.div
        className="px-5 py-12 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: people.length * 0.08 + 0.5, duration: dur.slow }}
      >
        <p className="text-quote text-lamp-text-3" style={{ fontSize: 16, lineHeight: "24px" }}>
          That&apos;s everyone for now.
        </p>
        <p className="text-caption text-lamp-text-3 mt-1">
          We&apos;ll tell you when someone new fits.
        </p>
      </motion.div>
    </div>
  );
}
