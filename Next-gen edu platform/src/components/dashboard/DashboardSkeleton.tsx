import { Skeleton } from "@/components/ui/Skeleton";

export function DashboardSkeleton() {
  return (
    <div
      className="grid flex-1 grid-cols-1 gap-4 p-4 pb-24 md:grid-cols-2 md:pb-4 lg:grid-cols-4 lg:gap-5 lg:p-6"
      aria-busy
      aria-label="Loading dashboard"
    >
      <Skeleton className="min-h-[180px] md:col-span-2 md:row-span-2 md:min-h-[280px] lg:col-span-2" />
      <Skeleton className="min-h-[160px]" />
      <Skeleton className="min-h-[160px]" />
      <Skeleton className="min-h-[160px]" />
      <Skeleton className="min-h-[160px]" />
      <Skeleton className="min-h-[200px] md:col-span-2 lg:col-span-2" />
    </div>
  );
}
