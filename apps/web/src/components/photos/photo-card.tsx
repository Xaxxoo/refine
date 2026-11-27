"use client";

import Image from "next/image";
import { PhotoScrim } from "@/components/brand/photo-scrim";
import { cn } from "@/lib/utils";

interface PhotoCardProps {
  src?: string;
  alt: string;
  status?: "approved" | "pending" | "rejected";
  children?: React.ReactNode;
  className?: string;
  aspectRatio?: string;
}

export function PhotoCard({
  src,
  alt,
  status = "approved",
  children,
  className,
  aspectRatio = "3/4",
}: PhotoCardProps) {
  return (
    <div
      className={cn("relative w-full overflow-hidden bg-lamp-surface-1", className)}
      style={{ aspectRatio }}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            className={cn(
              "object-cover",
              (status === "pending" || status === "rejected") && "blur-[28px]"
            )}
            style={{ filter: "saturate(.9) contrast(1.02) sepia(.06)" }}
            sizes="(max-width: 520px) 100vw, 520px"
          />
          {status === "pending" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-label text-lamp-text-2">Being reviewed</span>
            </div>
          )}
          {status === "rejected" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-lamp-hibiscus/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-lamp-hibiscus mb-1">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-label text-lamp-hibiscus">Not approved</span>
            </div>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-lamp-surface-3">
          <span className="text-display-m text-lamp-text-3">{alt[0]}</span>
        </div>
      )}
      <PhotoScrim />
      {children}
    </div>
  );
}
