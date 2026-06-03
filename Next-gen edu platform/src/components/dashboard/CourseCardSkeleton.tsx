import { Skeleton } from "@/components/ui/Skeleton";

export function CourseCardSkeleton() {
  return (
    <div
      className="min-h-[160px] rounded-2xl border border-white/[0.06] bg-[#12121a] p-5"
      aria-hidden
    >
      <Skeleton className="h-10 w-10 rounded-xl" />
      <Skeleton className="mt-4 h-4 w-3/4" />
      <Skeleton className="mt-2 h-3 w-1/2" />
      <Skeleton className="mt-4 h-1.5 w-full rounded-full" />
    </div>
  );
}
