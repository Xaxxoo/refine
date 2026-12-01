import { create } from "zustand";

interface OnboardingState {
  currentStep: number;
  firstName: string;
  dob: string;
  phone: string;
  gender: "male" | "female" | "non-binary" | "";
  interests: string[];
  photos: string[];
  briefText: string;
  completed: boolean;
  religion: string;
  education: string;
  smoking: string;
  drinking: string;
  children: string;
  preferredDatingGenders: string[];
  latitude: number | null;
  longitude: number | null;

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setFirstName: (name: string) => void;
  setDob: (dob: string) => void;
  setPhone: (phone: string) => void;
  setGender: (gender: OnboardingState["gender"]) => void;
  setInterests: (interests: string[]) => void;
  addPhoto: (url: string) => void;
  removePhoto: (url: string) => void;
  setBriefText: (text: string) => void;
  markCompleted: () => void;
  setReligion: (religion: string) => void;
  setEducation: (education: string) => void;
  setSmoking: (smoking: string) => void;
  setDrinking: (drinking: string) => void;
  setChildren: (children: string) => void;
  setPreferredDatingGenders: (genders: string[]) => void;
  setLatitude: (latitude: number | null) => void;
  setLongitude: (longitude: number | null) => void;
  reset: () => void;
}

const TOTAL_STEPS = 6; // steps 0 through 5

export const useOnboardingStore = create<OnboardingState>((set) => ({
  currentStep: 0,
  firstName: "",
  dob: "",
  phone: "",
  gender: "",
  interests: [],
  photos: [],
  briefText: "",
  completed: false,
  religion: "",
  education: "",
  smoking: "",
  drinking: "",
  children: "",
  preferredDatingGenders: [],
  latitude: null,
  longitude: null,

  setStep: (step) =>
    set({ currentStep: Math.max(0, Math.min(step, TOTAL_STEPS - 1)) }),
  nextStep: () =>
    set((s) => ({
      currentStep: Math.min(s.currentStep + 1, TOTAL_STEPS - 1),
    })),
  prevStep: () =>
    set((s) => ({ currentStep: Math.max(s.currentStep - 1, 0) })),
  setFirstName: (firstName) => set({ firstName }),
  setDob: (dob) => set({ dob }),
  setPhone: (phone) => set({ phone }),
  setGender: (gender) => set({ gender }),
  setInterests: (interests) => set({ interests }),
  addPhoto: (url) => set((s) => ({ photos: [...s.photos, url] })),
  removePhoto: (url) =>
    set((s) => ({ photos: s.photos.filter((p) => p !== url) })),
  setBriefText: (briefText) => set({ briefText }),
  markCompleted: () => set({ completed: true }),
  setReligion: (religion) => set({ religion }),
  setEducation: (education) => set({ education }),
  setSmoking: (smoking) => set({ smoking }),
  setDrinking: (drinking) => set({ drinking }),
  setChildren: (children) => set({ children }),
  setPreferredDatingGenders: (preferredDatingGenders) =>
    set({ preferredDatingGenders }),
  setLatitude: (latitude) => set({ latitude }),
  setLongitude: (longitude) => set({ longitude }),
  reset: () =>
    set({
      currentStep: 0,
      firstName: "",
      dob: "",
      phone: "",
      gender: "",
      interests: [],
      photos: [],
      briefText: "",
      completed: false,
      religion: "",
      education: "",
      smoking: "",
      drinking: "",
      children: "",
      preferredDatingGenders: [],
      latitude: null,
      longitude: null,
    }),
}));
