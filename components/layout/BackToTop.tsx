"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";

const SCROLL_THRESHOLD = 400;

export function BackToTop() {
  const { locale } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-28 right-4 z-[45] flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/35 bg-marine-950/95 text-lg text-cyan-100 shadow-lg backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-marine-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden"
      aria-label={locale === "pl" ? "Wróć na górę strony" : "Back to top"}
    >
      ↑
    </button>
  );
}
