"use client";

import { useState } from "react";
import { Drawer } from "vaul";
import { toast } from "sonner";

const blockReasons = [
  "I'm not interested",
  "Inappropriate messages",
  "Fake profile",
  "Other",
] as const;

const reportReasons = [
  "Harassment or threats",
  "Inappropriate photos",
  "Scam or fraud",
  "Underage user",
  "Other",
] as const;

interface SafetySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  personName: string;
  onBlock: (reason: string) => void;
  onReport: (reason: string) => void;
}

export function SafetySheet({
  open,
  onOpenChange,
  personName,
  onBlock,
  onReport,
}: SafetySheetProps) {
  const [mode, setMode] = useState<"main" | "block" | "report">("main");
  const [selectedReason, setSelectedReason] = useState<string>("");

  const handleBlock = () => {
    onBlock(selectedReason);
    onOpenChange(false);
    toast(`Blocked ${personName}`, {
      action: { label: "Undo", onClick: () => {} },
      duration: 8000,
    });
    setMode("main");
    setSelectedReason("");
  };

  const handleReport = () => {
    onReport(selectedReason);
    onOpenChange(false);
    toast("Report submitted. We will review this.");
    setMode("main");
    setSelectedReason("");
  };

  const reasons = mode === "block" ? blockReasons : reportReasons;

  return (
    <Drawer.Root open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) setMode("main"); }}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 bg-lamp-surface-2 rounded-t-sheet">
          <div className="mx-auto w-10 h-1 rounded-full bg-lamp-line-strong mt-3 mb-4" />

          <div className="px-5 pb-8">
            {mode === "main" ? (
              <>
                <h2 className="text-title text-lamp-text mb-6">{personName}</h2>
                <div className="space-y-2">
                  <button
                    onClick={() => setMode("block")}
                    className="w-full text-left px-4 py-3 rounded-input bg-lamp-surface-3 text-lamp-text text-body"
                  >
                    Block
                  </button>
                  <button
                    onClick={() => setMode("report")}
                    className="w-full text-left px-4 py-3 rounded-input bg-lamp-surface-3 text-lamp-hibiscus text-body"
                  >
                    Report
                  </button>
                </div>
                <p className="text-caption text-lamp-text-3 mt-4">
                  If you are in immediate danger, contact emergency services or call the
                  Lagos State Domestic & Sexual Violence Response Team: 08000 333 333
                </p>
              </>
            ) : (
              <>
                <h2 className="text-title text-lamp-text mb-1">
                  {mode === "block" ? "Block" : "Report"} {personName}
                </h2>
                <p className="text-body-s text-lamp-text-3 mb-4">
                  {mode === "block"
                    ? "They will not be able to see your profile or contact you."
                    : "We take reports seriously and will review this."}
                </p>
                <div className="space-y-2">
                  {reasons.map((reason) => (
                    <button
                      key={reason}
                      onClick={() => setSelectedReason(reason)}
                      className={`w-full text-left px-4 py-3 rounded-input border text-body ${
                        selectedReason === reason
                          ? "border-lamp-line-strong bg-lamp-surface-3 text-lamp-text"
                          : "border-lamp-line text-lamp-text-2"
                      }`}
                    >
                      {reason}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => { setMode("main"); setSelectedReason(""); }}
                    className="flex-1 py-3 rounded-button text-body text-lamp-text-2"
                  >
                    Back
                  </button>
                  <button
                    onClick={mode === "block" ? handleBlock : handleReport}
                    disabled={!selectedReason}
                    className="flex-1 py-3 rounded-button bg-lamp-text text-lamp-bg text-button disabled:opacity-40"
                  >
                    {mode === "block" ? "Block" : "Report"}
                  </button>
                </div>
              </>
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
