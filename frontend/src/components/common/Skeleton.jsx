export function Skeleton({ className = 'h-6 w-full' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded bg-[var(--color-surface-muted)] ${className}`}
    />
  );
}

export function TableSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <Skeleton className="h-10 w-full" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-8 w-full" />
      ))}
    </div>
  );
}

export function SectionSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-[1440px] space-y-4 px-3 py-8 sm:px-6 lg:px-10"
    >
      <Skeleton className="h-7 w-56" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-32 w-full rounded-lg" />
      </div>
    </div>
  );
}
