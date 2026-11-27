"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/onboarding/progress-bar";
import { PhotoGrid } from "@/components/photos/photo-grid";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useCalm } from "@/lib/use-calm";
import type { Photo } from "@/data/types";

/** Mock photos to simulate an upload experience */
const MOCK_PHOTOS: Photo[] = [
  {
    id: "photo-1",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=533&fit=crop",
    alt: "Profile photo 1",
    order: 0,
    status: "approved",
  },
  {
    id: "photo-2",
    url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=533&fit=crop",
    alt: "Profile photo 2",
    order: 1,
    status: "approved",
  },
  {
    id: "photo-3",
    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=533&fit=crop",
    alt: "Profile photo 3",
    order: 2,
    status: "pending",
  },
  {
    id: "photo-4",
    url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=533&fit=crop",
    alt: "Profile photo 4",
    order: 3,
    status: "rejected",
  },
];

export default function PhotosPage() {
  const router = useRouter();
  const { isCalm, spring: s, dur: d } = useCalm();
  const store = useOnboardingStore();

  const [photos, setPhotos] = useState<Photo[]>(MOCK_PHOTOS);

  const handleReorder = useCallback((reordered: Photo[]) => {
    setPhotos(reordered);
  }, []);

  const handleAddPhoto = useCallback(() => {
    // Mock: add a new "pending" photo
    const newId = `photo-${Date.now()}`;
    const mockUrls = [
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=533&fit=crop",
      "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=400&h=533&fit=crop",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=533&fit=crop",
    ];
    const newPhoto: Photo = {
      id: newId,
      url: mockUrls[photos.length % mockUrls.length],
      alt: `Profile photo ${photos.length + 1}`,
      order: photos.length,
      status: "pending",
    };
    setPhotos((prev) => [...prev, newPhoto]);
    store.addPhoto(newPhoto.url);
  }, [photos.length, store]);

  const handleContinue = useCallback(() => {
    // Persist photo URLs to store
    photos.forEach((p) => {
      if (!store.photos.includes(p.url)) {
        store.addPhoto(p.url);
      }
    });
    router.push("/describe");
  }, [photos, store, router]);

  const approvedCount = photos.filter((p) => p.status === "approved").length;
  const pendingCount = photos.filter((p) => p.status === "pending").length;
  const rejectedCount = photos.filter((p) => p.status === "rejected").length;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Progress: photos is step 3 of 6 in the full onboarding flow */}
      <div className="pt-4">
        <ProgressBar totalSteps={6} currentStep={3} />
      </div>

      <div className="flex-1 flex flex-col px-6 pt-10 pb-8">
        <motion.div
          initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={isCalm ? { duration: 0.2 } : s.settle}
        >
          <h2 className="text-display-m text-lamp-text mb-2">
            Add your photos
          </h2>
          <p className="text-body-s text-lamp-text-3 mb-8">
            At least 1 photo is required. Drag to reorder.
          </p>
        </motion.div>

        {/* Photo Grid */}
        <motion.div
          initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            isCalm ? { duration: 0.2, delay: 0.1 } : { delay: 0.15, ...s.settle }
          }
        >
          <PhotoGrid
            photos={photos}
            onReorder={handleReorder}
            onAddPhoto={handleAddPhoto}
            maxPhotos={6}
          />
        </motion.div>

        {/* Status captions */}
        <motion.div
          className="flex gap-4 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: d.base }}
        >
          {approvedCount > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lamp-sage" />
              <span className="text-caption text-lamp-text-3">
                {approvedCount} approved
              </span>
            </div>
          )}
          {pendingCount > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lamp-harmattan" />
              <span className="text-caption text-lamp-text-3">
                {pendingCount} reviewing
              </span>
            </div>
          )}
          {rejectedCount > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lamp-hibiscus" />
              <span className="text-caption text-lamp-text-3">
                {rejectedCount} rejected
              </span>
            </div>
          )}
        </motion.div>

        {/* Guidance note */}
        <motion.p
          className="text-caption text-lamp-text-3 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: d.base }}
        >
          Photos are reviewed to keep InWords safe. Blurred photos are still
          being checked.
        </motion.p>

        {/* CTA */}
        <div className="mt-auto pt-8">
          <motion.button
            onClick={handleContinue}
            disabled={photos.length === 0}
            className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
            whileTap={isCalm ? undefined : { scale: 0.97 }}
            transition={s.snap}
            initial={isCalm ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Continue
          </motion.button>
        </div>
      </div>
    </div>
  );
}
