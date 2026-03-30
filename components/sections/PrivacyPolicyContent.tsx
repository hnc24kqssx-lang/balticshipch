"use client";

import Link from "next/link";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { COOKIES_SECTION_ID } from "@/lib/cookies";
import { getPrivacyPolicyPage } from "@/lib/legal";

export function PrivacyPolicyContent() {
  const { locale } = useLocale();
  const copy = getPrivacyPolicyPage(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-marine-950"
      >
        {locale === "pl" ? "Przejdź do treści" : "Skip to content"}
      </a>
      <Navbar />
      <main id="main" className="pb-24 md:pb-0">
        <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
          <p className="text-sm text-slate-500">
            <Link
              href="/"
              className="font-medium text-cyan-400/90 transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              ← {copy.backToHome}
            </Link>
          </p>
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {copy.pageTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {copy.lastUpdatedLabel} {copy.lastUpdated}
          </p>
          <p className="mt-8 text-base leading-relaxed text-slate-300">{copy.intro}</p>

          <div className="mt-12 space-y-10">
            {copy.sections.map((section) => (
              <section
                key={section.title}
                id={
                  section.title === "Pliki cookies" || section.title === "Cookies"
                    ? COOKIES_SECTION_ID
                    : undefined
                }
              >
                <h2 className="font-display text-lg font-semibold text-white">{section.title}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
      <MobileCtaBar />
      <BackToTop />
    </>
  );
}
