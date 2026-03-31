"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { WELCOME_DONE_STORAGE_KEY } from "@/lib/welcome";

type WelcomeGateContextValue = {
  /** Odczyt localStorage zakończony (unikamy migania przed hydracją). */
  hydrated: boolean;
  /** True gdy użytkownik już wybrał język (localStorage). */
  welcomeComplete: boolean;
  /** Zapisuje localStorage i odblokowuje treść + cookies. */
  markWelcomeComplete: () => void;
};

const WelcomeGateContext = createContext<WelcomeGateContextValue | null>(null);

export function WelcomeGateProvider({ children }: { children: React.ReactNode }) {
  const [welcomeComplete, setWelcomeComplete] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useLayoutEffect(() => {
    try {
      if (window.localStorage.getItem(WELCOME_DONE_STORAGE_KEY) === "1") {
        setWelcomeComplete(true);
      }
    } catch {
      setWelcomeComplete(false);
    }
    setHydrated(true);
  }, []);

  const markWelcomeComplete = useCallback(() => {
    try {
      window.localStorage.setItem(WELCOME_DONE_STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setWelcomeComplete(true);
  }, []);

  const value = useMemo(
    () => ({
      hydrated,
      welcomeComplete,
      markWelcomeComplete,
    }),
    [hydrated, welcomeComplete, markWelcomeComplete],
  );

  return <WelcomeGateContext.Provider value={value}>{children}</WelcomeGateContext.Provider>;
}

export function useWelcomeGate(): WelcomeGateContextValue {
  const ctx = useContext(WelcomeGateContext);
  if (!ctx) {
    throw new Error("useWelcomeGate must be used within WelcomeGateProvider");
  }
  return ctx;
}
