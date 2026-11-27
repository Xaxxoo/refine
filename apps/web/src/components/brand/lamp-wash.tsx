"use client";

export function LampWash({ className = "" }: { className?: string }) {
  return (
    <div
      className={`lamp-wash absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
