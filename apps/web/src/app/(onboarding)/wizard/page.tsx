"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { PillOption } from "@/components/onboarding/pill-option";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useCalm } from "@/lib/use-calm";
import { spring } from "@/lib/motion";

interface WizardPrompt {
  question: string;
  options: string[];
  multi?: boolean;
}

const prompts: WizardPrompt[] = [
  {
    question: "What are you looking for?",
    options: ["Marriage", "Long-term relationship", "Still figuring it out"],
  },
  {
    question: "What matters most to you?",
    options: ["Faith", "Career", "Family", "Adventure"],
    multi: true,
  },
  {
    question: "How would your friends describe you?",
    options: [
      "Warm & nurturing",
      "Ambitious & driven",
      "Funny & lighthearted",
      "Calm & thoughtful",
      "Adventurous",
      "Creative",
      "Spiritual",
      "Independent",
    ],
    multi: true,
  },
  {
    question: "What is your faith?",
    options: [
      "Christianity",
      "Islam",
      "Traditional",
      "Spiritual",
      "Atheist",
      "Other",
    ],
  },
  {
    question: "What is your highest education?",
    options: [
      "Secondary school",
      "Diploma/HND",
      "Bachelor's degree",
      "Master's degree",
      "Doctorate",
      "Other",
    ],
  },
  {
    question: "Do you smoke?",
    options: ["Never", "Occasionally", "Regularly"],
  },
  {
    question: "Do you drink?",
    options: ["Never", "Socially", "Regularly"],
  },
  {
    question: "Do you have or want children?",
    options: [
      "I don't have children",
      "I have children",
      "I want children",
      "I don't want children",
      "Open to children",
    ],
  },
  {
    question: "Who are you looking to meet?",
    options: ["Men", "Women", "Everyone"],
  },
];

const stepVariants = {
  enter: { opacity: 0, y: 24 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

const calmVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function WizardPage() {
  const router = useRouter();
  const { isCalm, spring: s, dur: d } = useCalm();
  const store = useOnboardingStore();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[][]>(
    prompts.map(() => [])
  );
  const [showPreview, setShowPreview] = useState(false);

  const currentPrompt = prompts[step];
  const currentAnswers = answers[step];

  const toggleAnswer = useCallback(
    (option: string) => {
      setAnswers((prev) => {
        const updated = [...prev];
        const current = updated[step];
        if (currentPrompt.multi) {
          if (current.includes(option)) {
            updated[step] = current.filter((o) => o !== option);
          } else {
            updated[step] = [...current, option];
          }
        } else {
          updated[step] = [option];
        }
        return updated;
      });
    },
    [step, currentPrompt.multi]
  );

  const handleContinue = useCallback(() => {
    if (step < prompts.length - 1) {
      setStep((s) => s + 1);
    } else {
      setShowPreview(true);
    }
  }, [step]);

  const handleSkip = useCallback(() => {
    if (step < prompts.length - 1) {
      setStep((s) => s + 1);
    } else {
      setShowPreview(true);
    }
  }, [step]);

  const handleFinish = useCallback(() => {
    // Steps 0-2: flatten into interests
    const interestAnswers = answers.slice(0, 3).flat();
    store.setInterests(interestAnswers);

    // Step 3: religion
    if (answers[3]?.[0]) store.setReligion(answers[3][0]);

    // Step 4: education
    if (answers[4]?.[0]) store.setEducation(answers[4][0]);

    // Step 5: smoking
    const smokingMap: Record<string, string> = {
      Never: "never",
      Occasionally: "occasionally",
      Regularly: "regularly",
    };
    if (answers[5]?.[0]) store.setSmoking(smokingMap[answers[5][0]] ?? answers[5][0]);

    // Step 6: drinking
    const drinkingMap: Record<string, string> = {
      Never: "never",
      Socially: "socially",
      Regularly: "regularly",
    };
    if (answers[6]?.[0]) store.setDrinking(drinkingMap[answers[6][0]] ?? answers[6][0]);

    // Step 7: children
    const childrenMap: Record<string, string> = {
      "I don't have children": "none",
      "I have children": "have_children",
      "I want children": "want_children",
      "I don't want children": "dont_want",
      "Open to children": "open_to_children",
    };
    if (answers[7]?.[0]) store.setChildren(childrenMap[answers[7][0]] ?? answers[7][0]);

    // Step 8: preferred dating genders
    const genderMap: Record<string, string[]> = {
      Men: ["male"],
      Women: ["female"],
      Everyone: ["male", "female", "non-binary"],
    };
    if (answers[8]?.[0]) store.setPreferredDatingGenders(genderMap[answers[8][0]] ?? []);

    router.push("/location");
  }, [answers, store, router]);

  const variants = isCalm ? calmVariants : stepVariants;
  const transition = isCalm
    ? { duration: d.base }
    : { ...spring.settle, opacity: { duration: 0.16 } };

  if (showPreview) {
    return (
      <div className="flex flex-col min-h-screen px-6 pt-16 pb-8">
        <motion.div
          className="flex-1 flex flex-col items-center justify-center text-center"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={isCalm ? { duration: 0.2 } : spring.settle}
        >
          <div className="mb-8">
            <h2 className="text-display-m text-lamp-text mb-4">
              Here&rsquo;s how InWords works
            </h2>
            <p className="text-body text-lamp-text-2 max-w-[340px] mx-auto mb-6">
              You tell us who you&rsquo;re looking for in your own words. We read it,
              extract what matters, and you prioritise. Then we find people who
              actually match.
            </p>
          </div>

          <div className="w-full max-w-[300px] space-y-3 mb-10">
            {[
              { num: "1", text: "Write your brief" },
              { num: "2", text: "We read & extract" },
              { num: "3", text: "You prioritise" },
              { num: "4", text: "See your matches" },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                className="flex items-center gap-4 text-left"
                initial={isCalm ? { opacity: 1 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * 0.1,
                  ...(isCalm ? { duration: 0.2 } : spring.settle),
                }}
              >
                <span className="w-8 h-8 rounded-full bg-lamp-surface-3 border border-lamp-line flex items-center justify-center text-label text-lamp-text-3">
                  {item.num}
                </span>
                <span className="text-body text-lamp-text">{item.text}</span>
              </motion.div>
            ))}
          </div>

          <p className="text-body-s text-lamp-text-3 mb-8">
            Next: add a few photos, then write your brief.
          </p>
        </motion.div>

        <motion.button
          onClick={handleFinish}
          className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={isCalm ? { duration: 0.2, delay: 0.3 } : { delay: 0.4, ...spring.settle }}
          whileTap={isCalm ? undefined : { scale: 0.97 }}
        >
          Continue
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen px-6 pt-16 pb-8">
      {/* Step indicator */}
      <div className="flex gap-1.5 mb-10">
        {prompts.map((_, i) => (
          <div
            key={i}
            className={`h-[2px] flex-1 rounded-full transition-colors ${
              i <= step ? "bg-lamp-ember" : "bg-lamp-line"
            }`}
          />
        ))}
      </div>

      {/* Prompt content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`prompt-${step}`}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          className="flex-1 flex flex-col"
        >
          <h2 className="text-display-m text-lamp-text mb-8">
            {currentPrompt.question}
          </h2>

          <div className="flex flex-wrap gap-3">
            {currentPrompt.options.map((option) => (
              <PillOption
                key={option}
                label={option}
                selected={currentAnswers.includes(option)}
                onSelect={() => toggleAnswer(option)}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer buttons */}
      <div className="mt-auto pt-6 flex flex-col gap-3 items-center">
        <motion.button
          onClick={handleContinue}
          disabled={currentAnswers.length === 0}
          className="w-full h-[52px] rounded-button bg-lamp-text text-lamp-bg text-button flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
          whileTap={isCalm ? undefined : { scale: 0.97 }}
          transition={s.snap}
        >
          Continue
        </motion.button>

        <button
          onClick={handleSkip}
          className="text-body-s text-lamp-text-3 underline underline-offset-4"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
