import type { EvidenceLine } from "./types";

/**
 * Detailed evidence lines for a candidate deep-dive view.
 * These are generic enough to be used for any candidate, but are
 * written from the perspective of Ife reviewing a potential match.
 */

export const detailedEvidence: EvidenceLine[] = [
  {
    id: "det-ev-1",
    type: "match",
    title: "Shared faith values",
    detail:
      "Both of you describe faith as central to your lives. He attends church regularly and references God in how he makes major life decisions, which directly matches your non-negotiable preference for a God-fearing partner.",
    sourceQuote: "My faith guides everything I do",
  },
  {
    id: "det-ev-2",
    type: "match",
    title: "Marriage as the end goal",
    detail:
      "He explicitly states he is looking for a life partner and wants to build a home. This aligns with your stated desire for marriage rather than casual dating or situationships.",
    sourceQuote: "I want something real, not situationship vibes",
  },
  {
    id: "det-ev-3",
    type: "match",
    title: "Strong family bonds",
    detail:
      "He prioritises family and maintains close relationships with his parents and siblings. You wrote that family is everything, and his actions reflect the same value system.",
    sourceQuote: "Family means everything to me -- every Sunday is for Mama",
  },
  {
    id: "det-ev-4",
    type: "match",
    title: "Professional ambition",
    detail:
      "He holds a stable career and demonstrates drive in his professional life. This matches your preference for someone who is ambitious and has a clear plan for the future.",
    sourceQuote: "He should be ambitious and driven",
  },
];

export const detailedDifferences: EvidenceLine[] = [
  {
    id: "det-df-1",
    type: "difference",
    title: "Location and commute",
    detail:
      "He is based on the Mainland while you are in Lekki. Lagos traffic could make regular meetups during the work week difficult, though weekends would be more manageable.",
  },
  {
    id: "det-df-2",
    type: "difference",
    title: "Musical tastes not confirmed",
    detail:
      "Your brief mentions that a love for music -- especially Afrobeats or gospel -- is a bonus. His profile does not reference music at all, so this area of compatibility is unknown.",
  },
];
