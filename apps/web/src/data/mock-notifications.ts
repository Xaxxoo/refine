import type { Notification } from "./types";

export const notifications: Notification[] = [
  {
    id: "notif-1",
    text: "Tobi appeared on your shortlist. See why he is a strong match.",
    timestamp: "2026-11-25T10:00:00Z",
    read: false,
    type: "shortlist",
    group: "today",
  },
  {
    id: "notif-2",
    text: "You have a new message from Chidi.",
    timestamp: "2026-11-25T09:45:00Z",
    read: false,
    type: "message",
    group: "today",
  },
  {
    id: "notif-3",
    text: "Ibrahim matched with one of your non-negotiables: God-fearing.",
    timestamp: "2026-11-24T15:00:00Z",
    read: true,
    type: "match",
    group: "earlier",
  },
  {
    id: "notif-4",
    text: "Your brief has been updated. InWords re-analysed your preferences.",
    timestamp: "2026-11-23T12:00:00Z",
    read: true,
    type: "system",
    group: "earlier",
  },
  {
    id: "notif-5",
    text: "Emeka and you share 4 alignment points. Tap to explore.",
    timestamp: "2026-11-22T08:30:00Z",
    read: true,
    type: "shortlist",
    group: "earlier",
  },
];
