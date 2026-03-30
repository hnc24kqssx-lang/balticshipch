"use client";

import Image from "next/image";
import { useImageLightbox } from "@/components/providers/ImageLightboxProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getAboutCopy } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const { locale } = useLocale();
  const { open } = useImageLightbox();
  const copy = getAboutCopy(locale);
  const imgAlt = locale === "pl" ? "Operacje portowe" : "Port operations";

  return (
    <section id="about" className="border-b border-white/10 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-5 text-lg text-slate-300">{copy.lead}</p>
          <ul className="mt-8 space-y-5">
            {copy.bullets.map((b) => (
              <li key={b.title} className="flex gap-4">
                <span
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                  aria-hidden
                />
                <div>
                  <p className="font-semibold text-white">{b.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayMs={60} className="relative">
          <button
            type="button"
            onClick={() => open("/company-photos/hero-maritime-2.jpg", imgAlt)}
            className="glass-panel group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Image
              src="/company-photos/hero-maritime-2.jpg"
              alt={imgAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-marine-950/60 via-transparent to-cyan-500/10" />
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/20 bg-marine-950/60 px-2 py-1 text-[10px] font-semibold uppercase text-cyan-100/90 opacity-0 transition group-hover:opacity-100">
              {locale === "pl" ? "Powiększ" : "Zoom"}
            </span>
          </button>
          <div className="glass-card absolute -bottom-6 -left-4 max-w-xs rounded-2xl p-4 text-sm text-slate-200 shadow-xl sm:-left-2">
            {locale === "pl"
              ? "Jeden numer kontaktu dla załogi i biura armatorskiego."
              : "One contact line for crew and owner’s office."}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
