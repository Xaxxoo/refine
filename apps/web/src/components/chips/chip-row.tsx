"use client";

import { cn } from "@/lib/utils";

interface ChipRowProps {
  children: React.ReactNode;
  className?: string;
}

export function ChipRow({ children, className }: ChipRowProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none px-5">
        {children}
      </div>
      {/* Edge fade masks */}
      <div className="absolute left-0 top-0 bottom-1 w-5 bg-gradient-to-r from-lamp-bg to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-1 w-5 bg-gradient-to-l from-lamp-bg to-transparent pointer-events-none" />
    </div>
  );
}
