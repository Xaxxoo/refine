"use client";

import { useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface WheelColumnProps {
  items: string[];
  selected: number;
  onChange: (index: number) => void;
  label: string;
}

function WheelColumn({ items, selected, onChange, label }: WheelColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemHeight = 44;

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = selected * itemHeight;
    }
  }, [selected]);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollTop / itemHeight);
    if (idx !== selected && idx >= 0 && idx < items.length) {
      onChange(idx);
    }
  }, [selected, items.length, onChange]);

  return (
    <div className="relative flex-1" aria-label={label}>
      {/* Selection highlight */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[44px] border-y border-lamp-line pointer-events-none z-10" />
      <div
        ref={containerRef}
        className="h-[132px] overflow-y-auto scrollbar-none"
        style={{
          scrollSnapType: "y mandatory",
          paddingTop: itemHeight,
          paddingBottom: itemHeight,
        }}
        onScroll={handleScroll}
      >
        {items.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className={cn(
              "h-[44px] flex items-center justify-center text-body transition-colors",
              i === selected ? "text-lamp-text" : "text-lamp-text-3"
            )}
            style={{ scrollSnapAlign: "center" }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

interface DobWheelProps {
  day: number;
  month: number;
  year: number;
  onDayChange: (d: number) => void;
  onMonthChange: (m: number) => void;
  onYearChange: (y: number) => void;
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const days = Array.from({ length: 31 }, (_, i) => String(i + 1));
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 80 }, (_, i) => String(currentYear - 18 - i));

export function DobWheel({ day, month, year, onDayChange, onMonthChange, onYearChange }: DobWheelProps) {
  return (
    <div className="flex gap-2 mx-5 bg-lamp-surface-3 rounded-input p-2">
      <WheelColumn
        items={days}
        selected={day - 1}
        onChange={(i) => onDayChange(i + 1)}
        label="Day"
      />
      <WheelColumn
        items={months}
        selected={month}
        onChange={onMonthChange}
        label="Month"
      />
      <WheelColumn
        items={years}
        selected={years.indexOf(String(year))}
        onChange={(i) => onYearChange(Number(years[i]))}
        label="Year"
      />
    </div>
  );
}
