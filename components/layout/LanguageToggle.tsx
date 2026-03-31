"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/cn";

const options: { id: Locale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "pl", label: "PL" },
];

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className={cn(
        "inline-flex rounded-full border border-white/15 bg-white/5 p-1 text-xs font-semibold",
        className,
      )}
      role="group"
      aria-label="Język strony / Language"
    >
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => setLocale(opt.id)}
          className={cn(
            "min-w-[2.75rem] rounded-full px-3 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
            locale === opt.id
              ? "bg-gradient-to-r from-cyan-500/30 to-teal-500/20 text-white shadow-inner"
              : "text-slate-400 hover:text-white",
          )}
          aria-pressed={locale === opt.id}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
