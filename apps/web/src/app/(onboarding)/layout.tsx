"use client";

import { GrainOverlay } from "@/components/brand/grain-overlay";
import { PageTransition } from "@/components/layout/page-transition";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GrainOverlay />
      <PageTransition>
        <div className="min-h-screen max-w-[520px] mx-auto">
          {children}
        </div>
      </PageTransition>
    </>
  );
}
