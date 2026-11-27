"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, FileText, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/home", label: "Discover", icon: Search },
  { href: "/describe", label: "Briefs", icon: FileText },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/settings", label: "Profile", icon: User },
] as const;

export function BottomNav({ unreadCount = 0 }: { unreadCount?: number }) {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-lamp-bg border-t border-lamp-line"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-[520px] flex items-center justify-around h-14 px-4">
        {tabs.map((tab) => {
          const isActive =
            pathname === tab.href ||
            (tab.href !== "/home" && pathname.startsWith(tab.href));
          const Icon = tab.icon;

          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 py-1 px-3 min-w-[44px] min-h-[44px] justify-center",
                isActive ? "text-lamp-text" : "text-lamp-text-3"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="text-[10px] tracking-wide">
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-[1px] bg-lamp-text" />
              )}
              {tab.label === "Messages" && unreadCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-[18px] h-[18px] rounded-full bg-lamp-ember text-lamp-bg text-[10px] font-medium flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
