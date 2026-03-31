"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type HomePreloadGateContextValue = {
  /** Na `/` — false do momentu, aż LoadingScreen zakończy preload; na innych trasach — true. */
  preloadDone: boolean;
  setPreloadDone: (done: boolean) => void;
};

const HomePreloadGateContext = createContext<HomePreloadGateContextValue | null>(null);

export function HomePreloadGateProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [preloadDone, setPreloadDoneState] = useState(pathname !== "/");

  useLayoutEffect(() => {
    if (pathname !== "/") {
      setPreloadDoneState(true);
    } else {
      setPreloadDoneState(false);
    }
  }, [pathname]);

  const setPreloadDone = useCallback((done: boolean) => {
    setPreloadDoneState(done);
  }, []);

  const value = useMemo(
    () => ({ preloadDone, setPreloadDone }),
    [preloadDone, setPreloadDone],
  );

  return (
    <HomePreloadGateContext.Provider value={value}>{children}</HomePreloadGateContext.Provider>
  );
}

export function useHomePreloadGate(): HomePreloadGateContextValue {
  const ctx = useContext(HomePreloadGateContext);
  if (!ctx) {
    throw new Error("useHomePreloadGate must be used within HomePreloadGateProvider");
  }
  return ctx;
}
