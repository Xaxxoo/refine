"use client";

import { GrainOverlay } from "@/components/brand/grain-overlay";
import { BottomNav } from "@/components/layout/bottom-nav";
import { PageTransition } from "@/components/layout/page-transition";
import { Toaster } from "sonner";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GrainOverlay />
      <PageTransition>
        <div className="min-h-screen max-w-[520px] mx-auto pb-16">
          {children}
        </div>
      </PageTransition>
      <BottomNav unreadCount={2} />
      <Toaster
        position="bottom-center"
        toastOptions={{
          className: "!bg-lamp-surface-3 !text-lamp-text !border-lamp-line !rounded-card",
          style: { marginBottom: 72 },
        }}
      />
    </>
  );
}
