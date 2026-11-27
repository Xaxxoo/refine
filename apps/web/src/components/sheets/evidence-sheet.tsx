"use client";

import { Drawer } from "vaul";
import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { EvidenceLine } from "@/components/cards/evidence-line";
import type { EvidenceLine as EvidenceLineType } from "@/data/types";

interface EvidenceSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  evidence: EvidenceLineType[];
  differences: EvidenceLineType[];
}

export function EvidenceSheet({
  open,
  onOpenChange,
  evidence,
  differences,
}: EvidenceSheetProps) {
  const { isCalm, dur } = useCalm();

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} snapPoints={[0.4, 0.85]}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 flex flex-col bg-lamp-surface-2 rounded-t-sheet max-h-[85vh]">
          <div className="mx-auto w-10 h-1 rounded-full bg-lamp-line-strong mt-3 mb-2" />

          <div className="flex-1 overflow-y-auto px-5 pb-8">
            {/* Why you match */}
            <motion.h2
              className="text-display-m text-lamp-text mb-1"
              initial={isCalm ? {} : { opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: dur.slow }}
            >
              Why you match
            </motion.h2>
            <motion.div
              className="hairline mb-4"
              initial={isCalm ? {} : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ transformOrigin: "left" }}
              transition={{ duration: dur.slow, ease: [0.65, 0, 0.35, 1] }}
            />

            <div className="space-y-1" role="list" aria-label="Evidence of alignment">
              {evidence.map((line, i) => (
                <EvidenceLine key={line.id} line={line} index={i} />
              ))}
            </div>

            {/* Potential differences */}
            {differences.length > 0 && (
              <>
                <motion.div
                  className="h-[1px] bg-lamp-harmattan/30 my-6"
                  initial={isCalm ? {} : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  style={{ transformOrigin: "left" }}
                  transition={{ duration: dur.slow, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
                />
                <motion.h3
                  className="text-title text-lamp-harmattan mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: dur.base }}
                >
                  Potential differences
                </motion.h3>
                <div className="space-y-1" role="list" aria-label="Potential differences">
                  {differences.map((line, i) => (
                    <EvidenceLine key={line.id} line={line} index={i} />
                  ))}
                </div>
              </>
            )}

            <p className="text-caption text-lamp-text-3 mt-8">
              Based on what you both wrote. Not a score.
            </p>
            <button className="text-caption text-lamp-text-3 underline mt-1">
              Something wrong?
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
