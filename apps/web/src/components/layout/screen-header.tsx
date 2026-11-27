"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScreenHeaderProps {
  title?: string;
  showBack?: boolean;
  rightActions?: React.ReactNode;
  className?: string;
}

export function ScreenHeader({
  title,
  showBack = false,
  rightActions,
  className,
}: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center justify-between h-14 px-5 bg-lamp-bg/80 backdrop-blur-md",
        className
      )}
    >
      <div className="flex items-center gap-3 min-w-[44px]">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center w-11 h-11 -ml-2 text-lamp-text"
            aria-label="Go back"
          >
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {title && (
        <h1 className="text-title text-lamp-text truncate">{title}</h1>
      )}

      <div className="flex items-center gap-2 min-w-[44px] justify-end">
        {rightActions}
      </div>
    </header>
  );
}
