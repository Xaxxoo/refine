"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { SafetySheet } from "@/components/sheets/safety-sheet";
import { shortlistPeople } from "@/data/mock-users";

export default function SafetyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const person = shortlistPeople.find((p) => p.id === id) ?? shortlistPeople[0];

  return (
    <div className="min-h-screen">
      <SafetySheet
        open={true}
        onOpenChange={(open) => { if (!open) router.back(); }}
        personName={person.firstName}
        onBlock={() => router.push("/home")}
        onReport={() => router.push("/home")}
      />
    </div>
  );
}
