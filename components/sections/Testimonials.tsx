"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const AUTO_MS = 8000;

export function Testimonials() {
  const { locale } = useLocale();
  const [index, setIndex] = useState(0);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % testimonials.length),
    [],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length),
    [],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(next, AUTO_MS);
    return () => clearInterval(id);
  }, [next]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const t = testimonials[index];

  return (
    <section id="testimonials" className="border-b border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
              {locale === "pl" ? "Opinie" : "Testimonials"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              {locale === "pl" ? "Zaufanie załóg i biur" : "Trusted by crews and offices"}
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">
              {locale === "pl"
                ? "Głosy armatorów, biur i załóg — potwierdzona jakość dostaw i obsługi w porcie."
                : "Feedback from shipowners, agencies, and crews — proven quality of supplies and port services"}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label={locale === "pl" ? "Poprzednia opinia" : "Previous testimonial"}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label={locale === "pl" ? "Następna opinia" : "Next testimonial"}
            >
              ›
            </button>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div
            className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-10"
            role="region"
            aria-roledescription="carousel"
            aria-label={locale === "pl" ? "Opinie klientów" : "Client testimonials"}
            aria-live="polite"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
            <blockquote
              key={index}
              className="animate-testimonial-enter relative text-lg text-slate-100 sm:text-xl"
            >
              <span className="text-5xl font-serif leading-none text-cyan-400/50">“</span>
              <p className="-mt-2">{t.quote[locale]}</p>
            </blockquote>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
              <div className="text-right">
                <p className="font-semibold text-white">{t.author[locale]}</p>
                <p className="text-sm text-slate-400">{t.role[locale]}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-cyan-400" : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                  aria-label={
                    locale === "pl"
                      ? `Pokaż opinię ${i + 1} z ${testimonials.length}`
                      : `Show testimonial ${i + 1} of ${testimonials.length}`
                  }
                  aria-current={i === index}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
