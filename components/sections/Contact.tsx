"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { getContactCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const { locale } = useLocale();
  const copy = getContactCopy(locale);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject =
      locale === "pl"
        ? encodeURIComponent(`Zapytanie B2B — ${data.get("company") ?? ""}`)
        : encodeURIComponent(`B2B inquiry — ${data.get("company") ?? ""}`);
    const body = encodeURIComponent(
      [
        `${copy.formName}: ${data.get("name")}`,
        `${copy.formCompany}: ${data.get("company")}`,
        `${copy.formEmail}: ${data.get("email")}`,
        `${copy.formPhone}: ${data.get("phone")}`,
        "",
        `${copy.formMessage}:`,
        data.get("message"),
      ].join("\n"),
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
              {locale === "pl" ? "Kontakt" : "Contact"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-lg text-slate-300">{copy.subtitle}</p>

            <form
              className="mt-10 space-y-4"
              onSubmit={onSubmit}
              noValidate
              aria-describedby="contact-privacy"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  <span className="mb-1 block font-medium text-slate-200">{copy.formName}</span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  <span className="mb-1 block font-medium text-slate-200">{copy.formCompany}</span>
                  <input
                    name="company"
                    required
                    autoComplete="organization"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  <span className="mb-1 block font-medium text-slate-200">{copy.formEmail}</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  <span className="mb-1 block font-medium text-slate-200">{copy.formPhone}</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                  />
                </label>
              </div>
              <label className="block text-sm text-slate-300">
                <span className="mb-1 block font-medium text-slate-200">{copy.formMessage}</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                />
              </label>
              <p id="contact-privacy" className="text-xs text-slate-500">
                {copy.formPrivacy}
              </p>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-8 py-3.5 text-base font-semibold text-marine-950 shadow-[0_0_32px_rgba(34,211,238,0.25)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:w-auto"
              >
                {copy.formSubmit}
              </button>
              {sent && (
                <p className="text-sm text-cyan-200" role="status">
                  {copy.success}
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delayMs={80} className="space-y-6">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-500/20 blur-3xl" />
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="/company-photos/hero-maritime-3.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-marine-950/90 to-transparent" />
              </div>
              <p className="relative mt-4 text-sm text-slate-300">
                {siteConfig.address[locale]} · {siteConfig.hours[locale]}
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6">
              <div className="section-accent mb-2 h-0.5 w-12 rounded-full bg-gradient-to-r from-teal-400 to-amber-400/90" />
              <h3 className="font-display text-lg font-semibold text-white">{copy.quickTitle}</h3>
              <p className="mt-1 text-sm text-slate-400">{copy.quickSubtitle}</p>

              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300/90">
                    {copy.emailGeneral}
                  </p>
                  <a
                    href={`mailto:${siteConfig.emails.info}`}
                    className="font-medium text-slate-200 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {siteConfig.emails.info}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300/90">
                    {copy.emailTechnical}
                  </p>
                  <a
                    href={`mailto:${siteConfig.emails.tech}`}
                    className="font-medium text-slate-200 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {siteConfig.emails.tech}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300/90">
                    {copy.emailAccounting}
                  </p>
                  <a
                    href={`mailto:${siteConfig.emails.accounting}`}
                    className="font-medium text-slate-200 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {siteConfig.emails.accounting}
                  </a>
                </li>
              </ul>

              <p className="mt-8 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {copy.teamHeading}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {siteConfig.team.map((person) => {
                  const displayName = `${person.firstName[locale]} ${person.lastName}`;
                  return (
                    <div
                      key={person.photoSrc}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/15">
                        <Image
                          src={person.photoSrc}
                          alt={displayName}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{displayName}</p>
                        <p className="text-[11px] text-slate-500">{copy.phoneWhatsappLabel}</p>
                        <a
                          href={person.phoneHref}
                          className="text-sm font-medium text-cyan-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          {person.phone}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
