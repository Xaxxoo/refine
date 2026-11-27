"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  alt: string;
  monogram?: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, alt, monogram, size = 48, className }: AvatarProps) {
  const radius = "30%";

  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-lamp-surface-3 text-lamp-text",
          className
        )}
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          fontFamily: "var(--font-instrument-serif)",
          fontSize: size * 0.4,
        }}
        aria-label={alt}
      >
        {monogram || alt[0]?.toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={cn("relative overflow-hidden bg-lamp-surface-3", className)}
      style={{ width: size, height: size, borderRadius: radius }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={`${size}px`}
      />
    </div>
  );
}
