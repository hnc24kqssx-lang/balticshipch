"use client";

import { useEffect } from "react";
import NextImage from "next/image";
import { useHomePreloadGate } from "@/components/providers/HomePreloadGateProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useWelcomeGate } from "@/components/providers/WelcomeGateProvider";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/cn";

/**
 * Pełnoekranowy wybór języka po splashu (preload). EN jako pierwszy i domyślny akcent.
 */
export function LanguageWelcomeScreen() {
  const { hydrated, welcomeComplete, markWelcomeComplete } = useWelcomeGate();
  const { preloadDone } = useHomePreloadGate();
  const { setLocale } = useLocale();

  const visible = hydrated && !welcomeComplete && preloadDone;

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const choose = (locale: Locale) => {
    setLocale(locale);
    markWelcomeComplete();
  };

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[200] flex flex-col items-center justify-center bg-marine-950/95 p-6 backdrop-blur-md",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-lang-title"
    >
      <div className="glass-panel relative w-full max-w-lg rounded-3xl border border-white/15 px-8 py-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:px-12 sm:py-12">
        <div className="relative mx-auto mb-6 h-20 w-20 overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-[0_0_32px_rgba(34,211,238,0.15)]">
          <NextImage
            src="/company-photos/logo.png"
            alt=""
            fill
            sizes="80px"
            className="object-contain p-1"
            priority
          />
        </div>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
          Baltic Ship Chandler
        </p>
        <h1
          id="welcome-lang-title"
          className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          Choose your language
        </h1>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Wybierz język, aby przejść do strony. / Select a language to continue.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:mt-12">
          <button
            type="button"
            onClick={() => choose("en")}
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-4 text-base font-semibold text-marine-950 shadow-[0_0_36px_rgba(34,211,238,0.4)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            English — continue
          </button>
          <button
            type="button"
            onClick={() => choose("pl")}
            className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Polski — kontynuuj
          </button>
        </div>
      </div>
    </div>
  );
}
