"use client";

import Image from "next/image";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getHeroCopy } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  const { locale } = useLocale();
  const copy = getHeroCopy(locale);

  return (
    <section
      id="hero"
      className="relative isolate min-h-[88vh] overflow-hidden border-b border-white/10"
    >
      <div className="absolute inset-0">
        <Image
          src="/company-photos/hero-maritime-1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-marine-950/90 via-marine-950/75 to-marine-950"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.12),_transparent_55%)]"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col justify-start gap-10 px-4 pb-20 pt-4 sm:px-6 sm:pt-6 lg:pt-12">
        <Reveal>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/25 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/90">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
            {copy.badge}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">{copy.subtitle}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-8 py-3.5 text-base font-semibold text-marine-950 shadow-[0_0_40px_rgba(34,211,238,0.35)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              {copy.ctaPrimary}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80} className="grid gap-4 sm:grid-cols-3">
          {[
            locale === "pl" ? "Szczecin · baza operacyjna" : "Szczecin · operations base",
            locale === "pl" ? "Bałtyk · zasięg projektowy" : "Baltic · project reach",
            locale === "pl" ? "SLA 24/7 dla armatorów" : "24/7 SLA for owners",
          ].map((line) => (
            <div key={line} className="glass-card rounded-2xl px-5 py-4 text-sm text-slate-200">
              {line}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
