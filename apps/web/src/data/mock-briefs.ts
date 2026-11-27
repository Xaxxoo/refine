import type { BriefChip } from "./types";

export const sampleBriefText = `I want a man who truly fears God -- not the kind that just posts Bible verses on Instagram but someone who lives it daily. Church on Sundays is not optional, and I would love it if he is involved in ministry or at least has a genuine relationship with God.

He should be ambitious and driven. I am not looking for a billionaire, but I need someone who has a plan for his life and is actively working towards it. Education matters to me; at least a university degree, though it is more about the mindset than the paper.

Physically, I find tall men attractive. I know it is a bit superficial but I cannot help it -- at least 5'11" or taller. He must be based in Lagos because I am not doing long distance again. I tried it and it was not for me at all.

Family is everything. I want someone who values family the way I do, who calls his mother, who shows up for his siblings. I want to build that kind of home together. Marriage is the goal -- I am not here for situationships or "let's see where it goes."

He should not be a smoker. I cannot stand the smell and it is a dealbreaker for me. And finally, if he loves music -- especially Afrobeats or gospel -- that is a huge bonus. I want us to be able to vibe together at a concert or worship together in the living room.`;

export const extractedChips: BriefChip[] = [
  {
    id: "chip-1",
    label: "God-fearing",
    tier: "nn",
    confidence: "high",
    sourceText: "I want a man who truly fears God",
    sourceStart: 0,
    sourceEnd: 32,
  },
  {
    id: "chip-2",
    label: "Ambitious",
    tier: "st",
    confidence: "high",
    sourceText: "He should be ambitious and driven",
    sourceStart: 263,
    sourceEnd: 296,
  },
  {
    id: "chip-3",
    label: "Tall",
    tier: "st",
    confidence: "high",
    sourceText: "I find tall men attractive",
    sourceStart: 494,
    sourceEnd: 520,
  },
  {
    id: "chip-4",
    label: "Lagos-based",
    tier: "nn",
    confidence: "high",
    sourceText: "He must be based in Lagos",
    sourceStart: 573,
    sourceEnd: 598,
  },
  {
    id: "chip-5",
    label: "Wants marriage",
    tier: "nn",
    confidence: "high",
    sourceText: "Marriage is the goal",
    sourceStart: 814,
    sourceEnd: 834,
  },
  {
    id: "chip-6",
    label: "Family-oriented",
    tier: "nn",
    confidence: "high",
    sourceText: "I want someone who values family the way I do",
    sourceStart: 697,
    sourceEnd: 743,
  },
  {
    id: "chip-7",
    label: "Educated",
    tier: "st",
    confidence: "low",
    sourceText: "at least a university degree",
    sourceStart: 408,
    sourceEnd: 436,
  },
  {
    id: "chip-8",
    label: "Not a smoker",
    tier: "nn",
    confidence: "high",
    sourceText: "He should not be a smoker",
    sourceStart: 907,
    sourceEnd: 932,
  },
  {
    id: "chip-9",
    label: "Loves music",
    tier: "nh",
    confidence: "low",
    sourceText: "if he loves music -- especially Afrobeats or gospel -- that is a huge bonus",
    sourceStart: 976,
    sourceEnd: 1051,
  },
];
