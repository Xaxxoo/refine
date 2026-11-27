"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/stores/onboarding-store";

export default function Home() {
  const router = useRouter();
  const completed = useOnboardingStore((s) => s.completed);

  useEffect(() => {
    if (completed) {
      router.replace("/home");
    } else {
      router.replace("/welcome");
    }
  }, [completed, router]);

  return (
    <div className="min-h-screen bg-lamp-bg flex items-center justify-center">
      <div className="w-3 h-3 rounded-full bg-lamp-ember animate-pulse" />
    </div>
  );
}
