"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { Avatar } from "@/components/photos/avatar";

interface TwoLampsProps {
  person1: { photo?: string; name: string; monogram: string };
  person2: { photo?: string; name: string; monogram: string };
  reason: string;
  onDismiss: () => void;
  onSayHello: (message: string) => void;
  visible: boolean;
}

export function TwoLamps({
  person1,
  person2,
  reason,
  onDismiss,
  onSayHello,
  visible,
}: TwoLampsProps) {
  const { isCalm, spring, dur } = useCalm();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-lamp-bg px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: dur.base }}
        >
          {/* Two portraits */}
          <div className="relative flex items-center justify-center w-full mb-8">
            <motion.div
              initial={isCalm ? {} : { x: -160, opacity: 0 }}
              animate={isCalm ? {} : { x: -8, opacity: 1 }}
              transition={spring.soft}
            >
              <Avatar
                src={person1.photo}
                alt={person1.name}
                monogram={person1.monogram}
                size={112}
              />
            </motion.div>

            {/* Hairline between */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-[1px] bg-lamp-ember"
              initial={isCalm ? {} : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={
                isCalm
                  ? { duration: dur.base }
                  : { duration: 0.5, delay: 0.5, ease: [0.65, 0, 0.35, 1] }
              }
            />

            {/* Bloom */}
            {!isCalm && (
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(224,103,60,0.18) 0%, transparent 70%)",
                }}
                initial={{ scale: 0.6, opacity: 0.18 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.7 }}
              />
            )}

            <motion.div
              initial={isCalm ? {} : { x: 160, opacity: 0 }}
              animate={isCalm ? {} : { x: 8, opacity: 1 }}
              transition={spring.soft}
            >
              <Avatar
                src={person2.photo}
                alt={person2.name}
                monogram={person2.monogram}
                size={112}
              />
            </motion.div>
          </div>

          {/* Text */}
          <motion.h1
            className="text-display-m text-lamp-text text-center mb-2"
            initial={isCalm ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: isCalm ? 0.2 : 1.0, duration: dur.slow }}
          >
            You both.
          </motion.h1>
          <motion.p
            className="text-quote text-lamp-text-2 text-center max-w-xs"
            initial={isCalm ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)", y: 8 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ delay: isCalm ? 0.3 : 1.2, duration: dur.slow }}
          >
            {reason}
          </motion.p>

          {/* CTA */}
          <motion.button
            className="mt-10 px-8 py-3 rounded-button bg-lamp-text text-lamp-bg text-button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: isCalm ? 0.4 : 1.7, duration: dur.base }}
            onClick={() => onSayHello("Hello!")}
          >
            Say hello
          </motion.button>

          <motion.button
            className="mt-4 text-body-s text-lamp-text-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: isCalm ? 0.5 : 2.0, duration: dur.base }}
            onClick={onDismiss}
          >
            Later
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
