import type { Conversation, Message } from "./types";
import { shortlistPeople } from "./mock-users";

const ME = "u-ife";

export const conversations: Conversation[] = [
  {
    id: "conv-tobi",
    person: shortlistPeople[0], // Tobi
    lastMessage: "I will send you the address for that spot on the Island",
    lastMessageTime: "2 min ago",
    unread: true,
    pinned: true,
    typing: false,
    tickState: "delivered",
  },
  {
    id: "conv-chidi",
    person: shortlistPeople[1], // Chidi
    lastMessage: "Lol you have not tasted anything yet. Wait till Saturday",
    lastMessageTime: "1 hr ago",
    unread: false,
    pinned: false,
    typing: false,
    tickState: "read",
  },
  {
    id: "conv-kade",
    person: shortlistPeople[2], // Kade
    lastMessage: "",
    lastMessageTime: "Just now",
    unread: false,
    pinned: false,
    typing: true,
    tickState: "read",
  },
  {
    id: "conv-ibrahim",
    person: shortlistPeople[3], // Ibrahim
    lastMessage: "In sha Allah, we will talk more when I am back in Lagos next week",
    lastMessageTime: "Yesterday",
    unread: false,
    pinned: false,
    typing: false,
    tickState: "read",
  },
  {
    id: "conv-emeka",
    person: shortlistPeople[4], // Emeka
    lastMessage: "Have a blessed evening, Ife",
    lastMessageTime: "2 days ago",
    unread: false,
    pinned: false,
    typing: false,
    tickState: "sent",
  },
];

export const messages: Message[] = [
  // --- Tobi thread ---
  {
    id: "msg-tobi-1",
    conversationId: "conv-tobi",
    senderId: "u-tobi",
    text: "Hey Ife! I saw we matched on a few things in our briefs. How are you doing today?",
    timestamp: "2026-11-25T09:12:00Z",
    status: "read",
  },
  {
    id: "msg-tobi-2",
    conversationId: "conv-tobi",
    senderId: ME,
    text: "Hi Tobi! I am doing well, thank you. I really liked what you wrote about being intentional. That stood out to me.",
    timestamp: "2026-11-25T09:18:00Z",
    status: "read",
  },
  {
    id: "msg-tobi-3",
    conversationId: "conv-tobi",
    senderId: "u-tobi",
    text: "That means a lot honestly. I feel like too many people are playing games these days. Do you know any good spots for live music on the Island?",
    timestamp: "2026-11-25T09:25:00Z",
    status: "read",
  },
  {
    id: "msg-tobi-4",
    conversationId: "conv-tobi",
    senderId: ME,
    text: "Yes! There is this place near Landmark I have been meaning to check out. We could go sometime?",
    timestamp: "2026-11-25T09:30:00Z",
    status: "read",
  },
  {
    id: "msg-tobi-5",
    conversationId: "conv-tobi",
    senderId: "u-tobi",
    text: "I will send you the address for that spot on the Island",
    timestamp: "2026-11-25T10:45:00Z",
    status: "delivered",
  },

  // --- Chidi thread ---
  {
    id: "msg-chidi-1",
    conversationId: "conv-chidi",
    senderId: "u-chidi",
    text: "Ife, I have to ask -- what is your take on jollof rice? This is a very important question.",
    timestamp: "2026-11-25T07:00:00Z",
    status: "read",
  },
  {
    id: "msg-chidi-2",
    conversationId: "conv-chidi",
    senderId: ME,
    text: "Lol Chidi, there is only one correct answer and it is Nigerian jollof. No debate.",
    timestamp: "2026-11-25T07:15:00Z",
    status: "read",
  },
  {
    id: "msg-chidi-3",
    conversationId: "conv-chidi",
    senderId: "u-chidi",
    text: "Correct! You have already passed the first test. But I think my own jollof might be better than yours.",
    timestamp: "2026-11-25T07:30:00Z",
    status: "read",
  },
  {
    id: "msg-chidi-4",
    conversationId: "conv-chidi",
    senderId: ME,
    text: "Ha! That is bold talk. You will have to prove it.",
    timestamp: "2026-11-25T08:10:00Z",
    status: "read",
  },
  {
    id: "msg-chidi-5",
    conversationId: "conv-chidi",
    senderId: "u-chidi",
    text: "Lol you have not tasted anything yet. Wait till Saturday",
    timestamp: "2026-11-25T09:45:00Z",
    status: "read",
  },

  // --- Kade thread ---
  {
    id: "msg-kade-1",
    conversationId: "conv-kade",
    senderId: "u-kade",
    text: "Hey! Fellow music lover here. Have you been to Bogobiri before?",
    timestamp: "2026-11-25T08:00:00Z",
    status: "read",
  },
  {
    id: "msg-kade-2",
    conversationId: "conv-kade",
    senderId: ME,
    text: "I have heard about it but never been! Is it as good as people say?",
    timestamp: "2026-11-25T08:20:00Z",
    status: "read",
  },
  {
    id: "msg-kade-3",
    conversationId: "conv-kade",
    senderId: "u-kade",
    text: "It is amazing. They have live jazz on some nights. I think you would really enjoy the vibe there.",
    timestamp: "2026-11-25T08:35:00Z",
    status: "read",
  },

  // --- Ibrahim thread ---
  {
    id: "msg-ibrahim-1",
    conversationId: "conv-ibrahim",
    senderId: "u-ibrahim",
    text: "Assalamu alaikum, Ife. I appreciated your brief -- it is clear you know what you want. I respect that.",
    timestamp: "2026-11-24T14:00:00Z",
    status: "read",
  },
  {
    id: "msg-ibrahim-2",
    conversationId: "conv-ibrahim",
    senderId: ME,
    text: "Thank you, Ibrahim. I read yours too and I admire how grounded you seem. Are you in Lagos right now?",
    timestamp: "2026-11-24T14:30:00Z",
    status: "read",
  },
  {
    id: "msg-ibrahim-3",
    conversationId: "conv-ibrahim",
    senderId: "u-ibrahim",
    text: "I am in Abuja this week for a project. But I will be back on Monday.",
    timestamp: "2026-11-24T15:00:00Z",
    status: "read",
  },
  {
    id: "msg-ibrahim-4",
    conversationId: "conv-ibrahim",
    senderId: ME,
    text: "No worries at all. Safe travels and let me know when you are back.",
    timestamp: "2026-11-24T15:20:00Z",
    status: "read",
  },
  {
    id: "msg-ibrahim-5",
    conversationId: "conv-ibrahim",
    senderId: "u-ibrahim",
    text: "In sha Allah, we will talk more when I am back in Lagos next week",
    timestamp: "2026-11-24T15:35:00Z",
    status: "read",
  },

  // --- Emeka thread ---
  {
    id: "msg-emeka-1",
    conversationId: "conv-emeka",
    senderId: "u-emeka",
    text: "Ife! I saw you love gospel music too. Who is your favourite gospel artist right now?",
    timestamp: "2026-11-23T18:00:00Z",
    status: "read",
  },
  {
    id: "msg-emeka-2",
    conversationId: "conv-emeka",
    senderId: ME,
    text: "Emeka! I have been listening to a lot of Mercy Chinwo and Nathaniel Bassey lately. You?",
    timestamp: "2026-11-23T18:30:00Z",
    status: "read",
  },
  {
    id: "msg-emeka-3",
    conversationId: "conv-emeka",
    senderId: "u-emeka",
    text: "Nathaniel Bassey is incredible! I was at his concert last month. Next time he performs, we should go together.",
    timestamp: "2026-11-23T19:00:00Z",
    status: "read",
  },
  {
    id: "msg-emeka-4",
    conversationId: "conv-emeka",
    senderId: ME,
    text: "That would be lovely! I will hold you to that. Have a great night, Emeka.",
    timestamp: "2026-11-23T19:20:00Z",
    status: "read",
  },
  {
    id: "msg-emeka-5",
    conversationId: "conv-emeka",
    senderId: "u-emeka",
    text: "Have a blessed evening, Ife",
    timestamp: "2026-11-23T19:25:00Z",
    status: "sent",
  },
];
