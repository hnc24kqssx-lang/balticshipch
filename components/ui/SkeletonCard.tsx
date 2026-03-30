import { cn } from "@/lib/cn";

type SkeletonCardProps = {
  className?: string;
  lines?: number;
};

export function SkeletonCard({ className, lines = 3 }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        "glass-card animate-pulse space-y-3 border-white/5 p-6",
        className,
      )}
      aria-hidden
    >
      <div className="h-10 w-10 rounded-xl bg-white/10" />
      <div className="h-4 w-2/3 rounded bg-white/10" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-3 w-full rounded bg-white/5" />
      ))}
    </div>
  );
}
