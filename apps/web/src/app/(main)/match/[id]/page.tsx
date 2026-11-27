"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { TwoLamps } from "@/components/match/two-lamps";
import { shortlistPeople } from "@/data/mock-users";
import { currentUser } from "@/data/mock-profile";

export default function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const person = shortlistPeople.find((p) => p.id === id) ?? shortlistPeople[0];

  const sharedReasons = person.evidence
    .filter((e) => e.type === "match")
    .slice(0, 3)
    .map((e) => e.title.toLowerCase())
    .join(", ");

  return (
    <TwoLamps
      visible={true}
      person1={{
        photo: currentUser.photos[0]?.url,
        name: currentUser.firstName,
        monogram: currentUser.monogram,
      }}
      person2={{
        photo: person.photos[0]?.url,
        name: person.firstName,
        monogram: person.monogram,
      }}
      reason={sharedReasons || "want marriage, live in Lagos, and keep Sundays for church."}
      onDismiss={() => router.push("/home")}
      onSayHello={() => router.push(`/chat/${person.id}`)}
    />
  );
}
