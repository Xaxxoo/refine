"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Notification } from "@/data/types";

interface NotificationRowProps {
  notification: Notification;
  onDismiss: () => void;
}

export function NotificationRow({ notification, onDismiss }: NotificationRowProps) {
  const [dismissed, setDismissed] = useState(false);
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-200, -90, 0], [0, 0.5, 1]);
  const bg = useTransform(x, [-90, 0], ["rgba(201,71,90,0.2)", "transparent"]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -90) {
      setDismissed(true);
      setTimeout(onDismiss, 300);
    }
  };

  if (dismissed) return null;

  return (
    <motion.div style={{ background: bg }} className="relative overflow-hidden">
      <motion.div
        className="flex items-start gap-3 px-5 py-3"
        drag="x"
        dragConstraints={{ left: -200, right: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        style={{ x, opacity }}
      >
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-body",
            notification.read ? "text-lamp-text-2" : "text-lamp-text"
          )}>
            {notification.text}
          </p>
          <span className="text-caption text-lamp-text-3 mt-0.5 block">
            {notification.timestamp}
          </span>
        </div>

        {!notification.read && (
          <span className="w-2 h-2 rounded-full bg-lamp-ember flex-shrink-0 mt-2" />
        )}
      </motion.div>
    </motion.div>
  );
}
