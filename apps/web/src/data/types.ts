export interface Photo {
  id: string;
  url: string;
  alt: string;
  order: number;
  status: "approved" | "pending" | "rejected";
}

export type ChipTier = "nn" | "st" | "nh"; // non-negotiable, strong, nice-to-have

export interface BriefChip {
  id: string;
  label: string;
  tier: ChipTier;
  confidence: "high" | "low";
  sourceText: string;
  sourceStart: number;
  sourceEnd: number;
}

export interface EvidenceLine {
  id: string;
  type: "match" | "difference" | "unknown";
  title: string;
  detail: string;
  sourceQuote?: string;
}

export interface User {
  id: string;
  firstName: string;
  age: number;
  location: string;
  bio: string;
  photos: Photo[];
  monogram: string;
}

export interface ShortlistPerson extends User {
  rank: number;
  alignmentLabel: string;
  sharedWords: string;
  matchingChips: BriefChip[];
  evidence: EvidenceLine[];
  differences: EvidenceLine[];
  seen: boolean;
}

export interface Conversation {
  id: string;
  person: User;
  lastMessage: string;
  lastMessageTime: string;
  unread: boolean;
  pinned: boolean;
  typing: boolean;
  tickState: "sent" | "delivered" | "read";
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: "sent" | "delivered" | "read";
}

export interface Notification {
  id: string;
  text: string;
  timestamp: string;
  read: boolean;
  type: "match" | "message" | "shortlist" | "system";
  group: "today" | "earlier";
}
