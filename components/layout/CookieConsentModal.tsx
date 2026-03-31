"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useWelcomeGate } from "@/components/providers/WelcomeGateProvider";
import { COOKIE_CONSENT_STORAGE_KEY, PRIVACY_POLICY_PATH } from "@/lib/cookies";
import { getCookieConsentCopy } from "@/lib/legal";
import { cn } from "@/lib/cn";

/**
 * Modal wyśrodkowany, blokujący interakcję do momentu akceptacji zgody na cookies.
 * Wartość zapisywana w localStorage — bez zgody nie można korzystać ze strony.
 */
export function CookieConsentModal() {
  const { locale } = useLocale();
  const { hydrated, welcomeComplete } = useWelcomeGate();
  const copy = getCookieConsentCopy(locale);
  /** `null` = przed odczytem localStorage (brak migania u osób z zapisaną zgodą). */
  const [blocking, setBlocking] = useState<boolean | null>(null);

  useLayoutEffect(() => {
    if (!hydrated || !welcomeComplete) return;
    try {
      setBlocking(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) !== "accepted");
    } catch {
      setBlocking(true);
    }
  }, [hydrated, welcomeComplete]);

  useEffect(() => {
    if (blocking === true) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [blocking]);

  const accept = () => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, "accepted");
    } catch {
      /* brak storage — i tak zamykamy modal */
    }
    setBlocking(false);
  };

  if (!hydrated || !welcomeComplete) return null;
  if (blocking !== true) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[260] flex items-center justify-center p-4 sm:p-6",
        "bg-black/75 backdrop-blur-md",
      )}
    >
      <div
        className="glass-panel relative w-full max-w-lg rounded-3xl border border-white/15 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-desc"
      >
        <h2
          id="cookie-consent-title"
          className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
        >
          {copy.title}
        </h2>
        <p id="cookie-consent-desc" className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          {copy.description}{" "}
          <Link
            href={PRIVACY_POLICY_PATH}
            className="font-medium text-cyan-300 underline decoration-cyan-400/50 underline-offset-2 transition hover:text-cyan-200 hover:decoration-cyan-300"
          >
            {copy.privacyLink}
          </Link>
          {copy.descriptionSuffix}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={accept}
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-3.5 text-base font-semibold text-marine-950 shadow-[0_0_32px_rgba(34,211,238,0.35)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:w-auto"
          >
            {copy.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
