"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/onboarding/progress-bar";
import { DobWheel } from "@/components/onboarding/dob-wheel";
import { PillOption } from "@/components/onboarding/pill-option";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useCalm } from "@/lib/use-calm";
import { spring } from "@/lib/motion";

const TOTAL_STEPS = 5;

/** Shared-axis transition variants for step content */
const stepVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 60 : -60,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -60 : 60,
  }),
};

const calmVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

const genderOptions = ["Male", "Female", "Non-binary"] as const;
type GenderOption = (typeof genderOptions)[number];
const genderMap: Record<GenderOption, "male" | "female" | "non-binary"> = {
  Male: "male",
  Female: "female",
  "Non-binary": "non-binary",
};

export default function SignupPage() {
  const router = useRouter();
  const { isCalm, spring: s, dur: d } = useCalm();
  const store = useOnboardingStore();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  // Local form state
  const [firstName, setFirstName] = useState(store.firstName);
  const [dobDay, setDobDay] = useState(1);
  const [dobMonth, setDobMonth] = useState(0);
  const [dobYear, setDobYear] = useState(2000);
  const [phone, setPhone] = useState(store.phone);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [gender, setGender] = useState<GenderOption | "">("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const goNext = useCallback(() => {
    if (step >= TOTAL_STEPS - 1) {
      // Persist to store and navigate
      store.setFirstName(firstName);
      store.setDob(`${dobYear}-${String(dobMonth + 1).padStart(2, "0")}-${String(dobDay).padStart(2, "0")}`);
      store.setPhone(phone);
      if (gender) store.setGender(genderMap[gender]);
      router.push("/wizard");
      return;
    }

    // Persist step data
    switch (step) {
      case 0:
        store.setFirstName(firstName);
        break;
      case 1:
        store.setDob(`${dobYear}-${String(dobMonth + 1).padStart(2, "0")}-${String(dobDay).padStart(2, "0")}`);
        break;
      case 2:
        store.setPhone(phone);
        break;
      case 3:
        if (gender) store.setGender(genderMap[gender]);
        break;
    }

    setDirection(1);
    setStep((s) => s + 1);
  }, [step, firstName, dobDay, dobMonth, dobYear, phone, gender, store, router]);

  const isStepValid = useCallback(() => {
    switch (step) {
      case 0:
        return firstName.trim().length >= 2;
      case 1:
        return true; // DOB wheel always has a value
      case 2:
        return otpVerified;
      case 3:
        return gender !== "";
      case 4:
        return termsAccepted;
      default:
        return false;
    }
  }, [step, firstName, otpVerified, gender, termsAccepted]);

  const handleSendOtp = useCallback(() => {
    if (phone.length >= 10) {
      setOtpSent(true);
      // Mock: auto-verify after a moment
    }
  }, [phone]);

  const handleVerifyOtp = useCallback(() => {
    if (otp.length >= 4) {
      setOtpVerified(true);
    }
  }, [otp]);

  const variants = isCalm ? calmVariants : stepVariants;
  const transition = isCalm
    ? { duration: d.base }
    : { ...spring.settle, opacity: { duration: 0.16 } };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Progress Bar */}
      <div className="pt-4">
        <ProgressBar totalSteps={TOTAL_STEPS} currentStep={step} />
      </div>

      {/* Step Content */}
      <div className="flex-1 flex flex-col px-6 pt-10 pb-8 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          {/* Step 0: First Name */}
          {step === 0 && (
            <motion.div
              key="step-name"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-display-m text-lamp-text mb-3">
                What&rsquo;s your first name?
              </h2>
              <p className="text-body-s text-lamp-text-3 mb-8">
                This is how you&rsquo;ll appear on InWords.
              </p>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                autoFocus
                className="w-full px-5 py-3 rounded-full bg-lamp-surface-3 border border-lamp-line text-title text-lamp-text placeholder:text-lamp-text-3 outline-none focus:border-lamp-ember transition-colors"
              />
            </motion.div>
          )}

          {/* Step 1: Date of Birth */}
          {step === 1 && (
            <motion.div
              key="step-dob"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-display-m text-lamp-text mb-3">
                When were you born?
              </h2>
              <p className="text-body-s text-lamp-text-3 mb-8">
                You must be at least 18 to use InWords.
              </p>
              <DobWheel
                day={dobDay}
                month={dobMonth}
                year={dobYear}
                onDayChange={setDobDay}
                onMonthChange={setDobMonth}
                onYearChange={setDobYear}
              />
            </motion.div>
          )}

          {/* Step 2: Phone */}
          {step === 2 && (
            <motion.div
              key="step-phone"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-display-m text-lamp-text mb-3">
                Your phone number
              </h2>
              <p className="text-body-s text-lamp-text-3 mb-8">
                We&rsquo;ll send a verification code.
              </p>
              <div className="flex gap-3 mb-4">
                <span className="flex items-center px-4 py-3 rounded-full bg-lamp-surface-3 text-body text-lamp-text-2 border border-lamp-line">
                  +234
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setOtpSent(false);
                    setOtpVerified(false);
                  }}
                  placeholder="8012345678"
                  className="flex-1 px-5 py-3 rounded-full bg-lamp-surface-3 border border-lamp-line text-title text-lamp-text placeholder:text-lamp-text-3 outline-none focus:border-lamp-ember transition-colors"
                />
              </div>

              {!otpSent ? (
                <button
                  onClick={handleSendOtp}
                  disabled={phone.length < 10}
                  className="self-start px-5 py-2.5 rounded-button text-button text-lamp-text bg-lamp-surface-3 border border-lamp-line disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                >
                  Send code
                </button>
              ) : !otpVerified ? (
                <div className="flex flex-col gap-3">
                  <p className="text-body-s text-lamp-text-2">
                    Enter the 4-digit code sent to your phone.
                  </p>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="0000"
                    autoFocus
                    className="w-32 px-5 py-3 rounded-full bg-lamp-surface-3 border border-lamp-line text-title text-lamp-text placeholder:text-lamp-text-3 outline-none focus:border-lamp-ember transition-colors tracking-[0.3em] text-center"
                  />
                  <button
                    onClick={handleVerifyOtp}
                    disabled={otp.length < 4}
                    className="self-start px-5 py-2.5 rounded-button text-button text-lamp-text bg-lamp-surface-3 border border-lamp-line disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                  >
                    Verify
                  </button>
                </div>
              ) : (
                <motion.p
                  className="text-body-s text-lamp-sage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Verified
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Step 3: Gender */}
          {step === 3 && (
            <motion.div
              key="step-gender"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-display-m text-lamp-text mb-3">
                How do you identify?
              </h2>
              <p className="text-body-s text-lamp-text-3 mb-8">
                This helps us show you the right people.
              </p>
              <div className="flex flex-wrap gap-3">
                {genderOptions.map((opt) => (
                  <PillOption
                    key={opt}
                    label={opt}
                    selected={gender === opt}
                    onSelect={() => setGender(opt)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Terms */}
          {step === 4 && (
            <motion.div
              key="step-terms"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="flex-1 flex flex-col"
            >
              <h2 className="text-display-m text-lamp-text mb-3">
                Before we continue
              </h2>
              <p className="text-body-s text-lamp-text-3 mb-8">
                Please review and accept our terms.
              </p>

              <div className="bg-lamp-surface-2 rounded-card p-6 mb-6 space-y-4">
                <p className="text-body-s text-lamp-text-2">
                  By creating an account you agree to InWords&rsquo;{" "}
                  <span className="text-lamp-text underline underline-offset-4">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-lamp-text underline underline-offset-4">
                    Privacy Policy
                  </span>
                  . We take your safety seriously.
                </p>
                <p className="text-body-s text-lamp-text-2">
                  You confirm you are at least 18 years old and that the information
                  you provide is accurate.
                </p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={termsAccepted}
                  onClick={() => setTermsAccepted(!termsAccepted)}
                  className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-[4px] border-2 flex items-center justify-center transition-colors ${
                    termsAccepted
                      ? "bg-lamp-ember border-lamp-ember"
                      : "bg-transparent border-lamp-line-strong"
                  }`}
                >
                  {termsAccepted && (
                    <svg
                      width="12"
                      height="10"
                      viewBox="0 0 12 10"
                      fill="none"
                      className="text-lamp-bg"
                    >
                      <path
                        d="M1 5L4.5 8.5L11 1.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
                <span className="text-body-s text-lamp-text">
                  I accept the Terms of Service and Privacy Policy
                </span>
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        <motion.div
          className="mt-auto pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: d.base }}
        >
          <motion.button
            onClick={goNext}
            disabled={!isStepValid()}
            className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
            whileTap={isCalm ? undefined : { scale: 0.97 }}
            transition={s.snap}
          >
            {step === TOTAL_STEPS - 1 ? "Create account" : "Continue"}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
