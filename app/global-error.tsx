"use client";

/**
 * Granica błędu root — używana gdy błąd obejmuje cały layout (np. krytyczna awaria bundla).
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-marine-950 text-white antialiased">
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold">Critical error</h2>
          <p className="max-w-md text-sm text-slate-400">
            Uruchom ponownie dev server: zatrzymaj wszystkie instancje (Ctrl+C), potem{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-200">npm run clean</code> i{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-200">npm run dev</code>.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-3 text-sm font-semibold text-marine-950"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
