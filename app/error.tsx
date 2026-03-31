"use client";

/**
 * Granica błędu segmentu — Next wymaga jej, by poprawnie obsłużyć awarie renderu
 * (w tym „missing required error components” przy niespójnym cache `.next`).
 */
export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-marine-950 px-6 py-16 text-center">
      <h2 className="font-display text-xl font-semibold text-white">Coś poszło nie tak</h2>
      <p className="max-w-md text-sm text-slate-400">
        Odśwież stronę lub spróbuj ponownie. Jeśli problem wraca, zatrzymaj serwer dev, uruchom{" "}
        <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-200">npm run clean</code>, potem{" "}
        <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyan-200">npm run dev</code>.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-3 text-sm font-semibold text-marine-950"
      >
        Spróbuj ponownie
      </button>
    </div>
  );
}
