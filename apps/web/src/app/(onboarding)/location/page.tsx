"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useCalm } from "@/lib/use-calm";

export default function LocationPage() {
  const router = useRouter();
  const { isCalm, spring: s } = useCalm();
  const store = useOnboardingStore();

  const [error, setError] = useState<string | null>(null);
  const [requesting, setRequesting] = useState(false);

  const handleEnable = useCallback(() => {
    setRequesting(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        store.setLatitude(position.coords.latitude);
        store.setLongitude(position.coords.longitude);
        router.push("/photos");
      },
      (err) => {
        setRequesting(false);
        if (err.code === err.PERMISSION_DENIED) {
          setError("Location permission was denied. You can skip this step.");
        } else {
          setError("Unable to get your location. You can skip this step.");
        }
      },
    );
  }, [store, router]);

  const handleSkip = useCallback(() => {
    router.push("/photos");
  }, [router]);

  return (
    <div className="flex flex-col min-h-screen px-6 pt-16 pb-8">
      <motion.div
        className="flex-1 flex flex-col items-center justify-center text-center"
        initial={isCalm ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={isCalm ? { duration: 0.2 } : s.settle}
      >
        <h2 className="text-display-m text-lamp-text mb-4">
          Enable location
        </h2>
        <p className="text-body text-lamp-text-2 max-w-[340px] mx-auto mb-6">
          This helps us find people near you.
        </p>

        {error && (
          <p className="text-body-s text-lamp-hibiscus mb-6">{error}</p>
        )}
      </motion.div>

      <div className="mt-auto flex flex-col gap-3 items-center">
        <motion.button
          onClick={handleEnable}
          disabled={requesting}
          className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
          whileTap={isCalm ? undefined : { scale: 0.97 }}
          transition={s.snap}
          initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Enable location
        </motion.button>

        <button
          onClick={handleSkip}
          className="text-body-s text-lamp-text-3 underline underline-offset-4"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
