"use client";

import NextImage from "next/image";
import { useEffect, useState } from "react";
import { useHomePreloadGate } from "@/components/providers/HomePreloadGateProvider";
import { useWelcomeGate } from "@/components/providers/WelcomeGateProvider";
import { preloadImageUrls } from "@/lib/content";

type LoadingScreenProps = {
  children: React.ReactNode;
};

/**
 * Pełnoekranowy ekran ładowania do momentu preloadu kluczowych zdjęć w public.
 */
export function LoadingScreen({ children }: LoadingScreenProps) {
  const [ready, setReady] = useState(false);
  const { setPreloadDone } = useHomePreloadGate();
  const { hydrated, welcomeComplete } = useWelcomeGate();

  useEffect(() => {
    let cancelled = false;

    const preloadOne = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    Promise.all(preloadImageUrls.map(preloadOne)).then(() => {
      if (!cancelled) {
        requestAnimationFrame(() => {
          setReady(true);
          setPreloadDone(true);
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [setPreloadDone]);

  const showMain = ready && hydrated && welcomeComplete;

  return (
    <>
      <div
        aria-hidden={ready}
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-marine-950 transition-opacity duration-500 ease-out ${
          ready ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="glass-panel relative mx-6 max-w-xs rounded-3xl px-10 py-12 text-center">
          {/* Glow ring za logo */}
          <div className="relative mx-auto mb-8 flex items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-cyan-500/20" style={{ animationDuration: "2s" }} />
            <span className="absolute -inset-3 rounded-full bg-gradient-to-br from-cyan-500/10 to-teal-500/5 blur-xl" />
            <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-[0_0_40px_rgba(34,211,238,0.18)]">
              <NextImage
                src="/company-photos/logo.png"
                alt="Baltic Ship Chandler"
                fill
                sizes="112px"
                className="object-contain p-1"
                priority
              />
            </div>
          </div>
          <p className="font-display text-xl font-semibold tracking-tight text-white">
            Baltic Ship Chandler
          </p>
          <p className="mt-1.5 text-sm text-slate-400">
            Ładowanie… / Loading…
          </p>
          <div
            className="mt-8 h-0.5 w-full overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-busy={!ready}
            aria-label="Ładowanie strony"
          >
            <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          </div>
        </div>
      </div>
      <div
        className={`${showMain ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!showMain}
      >
        {children}
      </div>
    </>
  );
}
