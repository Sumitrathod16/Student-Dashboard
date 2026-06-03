interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`skeleton-pulse rounded-lg bg-white/[0.06] ${className}`}
      aria-hidden
    />
  );
}
