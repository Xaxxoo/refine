"use client";

import { useState } from "react";
import { Drawer } from "vaul";

interface InterestSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  personName: string;
  suggestion?: string;
  remainingInterests?: number;
  onSend: (note: string) => void;
}

export function InterestSheet({
  open,
  onOpenChange,
  personName,
  suggestion = "",
  remainingInterests = 4,
  onSend,
}: InterestSheetProps) {
  const [note, setNote] = useState("");

  const handleSend = () => {
    onSend(note || suggestion);
    setNote("");
    onOpenChange(false);
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 bg-lamp-surface-2 rounded-t-sheet">
          <div className="mx-auto w-10 h-1 rounded-full bg-lamp-line-strong mt-3 mb-4" />

          <div className="px-5 pb-8">
            <h2 className="text-display-m text-lamp-text mb-1">
              Express interest
            </h2>
            <p className="text-body-s text-lamp-text-3 mb-6">
              Send a note to {personName}. They will see it if you match.
            </p>

            <div className="relative">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={suggestion || `Say something to ${personName}...`}
                className="w-full h-24 px-4 py-3 rounded-input bg-lamp-surface-3 text-body text-lamp-text placeholder:text-lamp-text-3 border border-lamp-line focus:border-lamp-line-strong focus:outline-none resize-none"
                maxLength={300}
              />
              <span className="absolute bottom-3 right-3 text-caption text-lamp-text-3">
                {note.length}/300
              </span>
            </div>

            <p className="text-caption text-lamp-text-3 mt-2">
              Optional. {remainingInterests} interests left this week.
            </p>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => onOpenChange(false)}
                className="flex-1 py-3 rounded-button text-body text-lamp-text-2"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                className="flex-1 py-3 rounded-button bg-lamp-text text-lamp-bg text-button"
              >
                Express interest
              </button>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
