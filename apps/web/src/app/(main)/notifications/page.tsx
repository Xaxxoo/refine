"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { LampWash } from "@/components/brand/lamp-wash";
import { NotificationRow } from "@/components/cards/notification-row";
import { notifications as mockNotifications } from "@/data/mock-notifications";
import type { Notification } from "@/data/types";

export default function NotificationsPage() {
  const { isCalm, dur } = useCalm();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const today = notifications.filter((n) => n.group === "today");
  const earlier = notifications.filter((n) => n.group === "earlier");

  const handleDismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const hasUnread = notifications.some((n) => !n.read);

  return (
    <div className="relative min-h-screen">
      <LampWash />

      <div className="px-5 pt-14 pb-4 flex items-end justify-between">
        <motion.h1
          className="text-display-l text-lamp-text"
          initial={isCalm ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: dur.slow }}
        >
          Notifications
        </motion.h1>
        {hasUnread && (
          <button
            onClick={handleMarkAllRead}
            className="text-body-s text-lamp-text-3 pb-1"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="hairline mx-5" />

      {today.length > 0 && (
        <>
          <div className="px-5 pt-4 pb-2">
            <span className="text-label text-lamp-text-3">TODAY</span>
          </div>
          {today.map((n) => (
            <NotificationRow
              key={n.id}
              notification={n}
              onDismiss={() => handleDismiss(n.id)}
            />
          ))}
        </>
      )}

      {earlier.length > 0 && (
        <>
          <div className="px-5 pt-4 pb-2">
            <span className="text-label text-lamp-text-3">EARLIER</span>
          </div>
          {earlier.map((n) => (
            <NotificationRow
              key={n.id}
              notification={n}
              onDismiss={() => handleDismiss(n.id)}
            />
          ))}
        </>
      )}

      {notifications.length === 0 && (
        <div className="px-5 py-12 text-center">
          <p className="text-quote text-lamp-text-3" style={{ fontSize: 16 }}>
            Nothing new right now.
          </p>
        </div>
      )}
    </div>
  );
}
