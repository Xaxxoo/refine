"use client";

export function PhotoScrim({ className = "" }: { className?: string }) {
  return (
    <div
      className={`photo-scrim absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
