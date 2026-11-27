"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { InterestSheet } from "@/components/sheets/interest-sheet";
import { shortlistPeople } from "@/data/mock-users";

export default function InterestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const person = shortlistPeople.find((p) => p.id === id) ?? shortlistPeople[0];

  return (
    <div className="min-h-screen flex items-center justify-center">
      <InterestSheet
        open={true}
        onOpenChange={(open) => { if (!open) router.back(); }}
        personName={person.firstName}
        suggestion={`I noticed we both ${person.sharedWords.toLowerCase()}`}
        onSend={() => router.push(`/match/${person.id}`)}
      />
    </div>
  );
}
