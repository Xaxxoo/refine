"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useCalm } from "@/lib/use-calm";
import { LampWash } from "@/components/brand/lamp-wash";
import { ConversationRow } from "@/components/cards/conversation-row";
import { conversations } from "@/data/mock-conversations";

export default function MessagesPage() {
  const router = useRouter();
  const { isCalm, dur, stagger: staggerTokens } = useCalm();
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "pinned">("all");

  const filtered = conversations
    .filter((c) =>
      filter === "pinned" ? c.pinned : true
    )
    .filter((c) =>
      searchQuery
        ? c.person.firstName.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    );

  const pinned = filtered.filter((c) => c.pinned);
  const all = filtered.filter((c) => !c.pinned);

  return (
    <div className="relative min-h-screen">
      <LampWash />

      <div className="px-5 pt-14 pb-4">
        <motion.h1
          className="text-display-l text-lamp-text mb-4"
          initial={isCalm ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: dur.slow }}
        >
          Messages
        </motion.h1>

        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            strokeWidth={1.5}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-lamp-text-3"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations"
            className="w-full pl-9 pr-4 py-2.5 rounded-input bg-lamp-surface-3 text-body text-lamp-text placeholder:text-lamp-text-3 border border-lamp-line focus:border-lamp-line-strong focus:outline-none"
          />
        </div>

        {/* Filter */}
        <div className="flex gap-4 mt-3">
          <button
            onClick={() => setFilter("pinned")}
            className={`text-label ${filter === "pinned" ? "text-lamp-text" : "text-lamp-text-3"}`}
          >
            PINNED
          </button>
          <button
            onClick={() => setFilter("all")}
            className={`text-label ${filter === "all" ? "text-lamp-text" : "text-lamp-text-3"}`}
          >
            ALL
          </button>
        </div>
      </div>

      <div className="hairline mx-5" />

      {/* Pinned */}
      {pinned.length > 0 && filter === "all" && (
        <>
          <div className="px-5 pt-3 pb-1">
            <span className="text-label text-lamp-text-3">PINNED</span>
          </div>
          {pinned.map((conv, i) => (
            <motion.div
              key={conv.id}
              initial={isCalm ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * staggerTokens.rows, duration: dur.base }}
            >
              <ConversationRow
                conversation={conv}
                onTap={() => router.push(`/chat/${conv.id}`)}
              />
              <div className="hairline mx-5" />
            </motion.div>
          ))}
        </>
      )}

      {/* All */}
      {all.length > 0 && (
        <>
          {filter === "all" && pinned.length > 0 && (
            <div className="px-5 pt-3 pb-1">
              <span className="text-label text-lamp-text-3">ALL</span>
            </div>
          )}
          {all.map((conv, i) => (
            <motion.div
              key={conv.id}
              initial={isCalm ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: (pinned.length + i) * staggerTokens.rows,
                duration: dur.base,
              }}
            >
              <ConversationRow
                conversation={conv}
                onTap={() => router.push(`/chat/${conv.id}`)}
              />
              {i < all.length - 1 && <div className="hairline mx-5" />}
            </motion.div>
          ))}
        </>
      )}

      {filtered.length === 0 && (
        <div className="px-5 py-12 text-center">
          <p className="text-quote text-lamp-text-3" style={{ fontSize: 16 }}>
            No conversations yet.
          </p>
        </div>
      )}
    </div>
  );
}
