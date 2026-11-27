"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCalm } from "@/lib/use-calm";
import { useUIStore } from "@/stores/ui-store";
import { LampWash } from "@/components/brand/lamp-wash";
import { Switch } from "@/components/ui/switch";
import { Avatar } from "@/components/photos/avatar";
import { currentUser } from "@/data/mock-profile";

export default function SettingsPage() {
  const { isCalm, dur } = useCalm();
  const { reduceMotion, toggleReduceMotion, theme, setTheme } = useUIStore();
  const [discoverable, setDiscoverable] = useState(true);
  const [showAge, setShowAge] = useState(true);
  const [showLocation, setShowLocation] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  return (
    <div className="relative min-h-screen">
      <LampWash />

      <div className="px-5 pt-14 pb-6">
        <motion.h1
          className="text-display-l text-lamp-text mb-6"
          initial={isCalm ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: dur.slow }}
        >
          Settings
        </motion.h1>

        {/* Profile card */}
        <div className="flex items-center gap-4 mb-8">
          <Avatar
            src={currentUser.photos[0]?.url}
            alt={currentUser.firstName}
            monogram={currentUser.monogram}
            size={64}
          />
          <div>
            <p className="text-title text-lamp-text">{currentUser.firstName}, {currentUser.age}</p>
            <p className="text-body-s text-lamp-text-3">{currentUser.location}</p>
          </div>
        </div>
      </div>

      {/* Privacy */}
      <div className="px-5">
        <span className="text-label text-lamp-text-3 block mb-4">PRIVACY</span>

        <SettingRow
          label="Discoverable"
          description="Other people can see your profile"
          checked={discoverable}
          onChange={setDiscoverable}
        />
        <SettingRow
          label="Show age"
          description="Display your age on your profile"
          checked={showAge}
          onChange={setShowAge}
        />
        <SettingRow
          label="Show location"
          description="Display your area on your profile"
          checked={showLocation}
          onChange={setShowLocation}
        />
      </div>

      <div className="hairline mx-5 my-4" />

      {/* Accessibility */}
      <div className="px-5">
        <span className="text-label text-lamp-text-3 block mb-4">ACCESSIBILITY</span>

        <SettingRow
          label="Reduce motion"
          description="Simplify animations throughout the app"
          checked={reduceMotion}
          onChange={toggleReduceMotion}
        />
      </div>

      <div className="hairline mx-5 my-4" />

      {/* Appearance */}
      <div className="px-5">
        <span className="text-label text-lamp-text-3 block mb-4">APPEARANCE</span>

        <div className="flex gap-3">
          <button
            onClick={() => setTheme("dark")}
            className={`flex-1 py-3 rounded-input border text-button text-center ${
              theme === "dark"
                ? "border-lamp-line-strong bg-lamp-surface-3 text-lamp-text"
                : "border-lamp-line text-lamp-text-3"
            }`}
          >
            Dark
          </button>
          <button
            onClick={() => setTheme("light")}
            className={`flex-1 py-3 rounded-input border text-button text-center ${
              theme === "light"
                ? "border-lamp-line-strong bg-lamp-surface-3 text-lamp-text"
                : "border-lamp-line text-lamp-text-3"
            }`}
          >
            Light
          </button>
        </div>
      </div>

      <div className="hairline mx-5 my-4" />

      {/* Account */}
      <div className="px-5 pb-24">
        <span className="text-label text-lamp-text-3 block mb-4">ACCOUNT</span>

        <button className="text-body text-lamp-text-2 py-2 w-full text-left">
          Log out
        </button>

        {!deleteConfirm ? (
          <button
            onClick={() => setDeleteConfirm(true)}
            className="text-body text-lamp-hibiscus py-2 w-full text-left mt-2"
          >
            Delete account
          </button>
        ) : (
          <div className="mt-2 p-4 rounded-card bg-lamp-surface-1 border border-lamp-line">
            <p className="text-body text-lamp-text mb-2">
              This will permanently delete your account, all your briefs, conversations, and matches.
              This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(false)}
                className="flex-1 py-2 rounded-button text-body text-lamp-text-2"
              >
                Cancel
              </button>
              <button className="flex-1 py-2 rounded-button bg-[#C9475A] text-lamp-text text-button">
                Delete forever
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SettingRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 mr-4">
        <p className="text-body text-lamp-text">{label}</p>
        <p className="text-caption text-lamp-text-3">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
