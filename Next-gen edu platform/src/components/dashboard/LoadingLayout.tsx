import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { NAV_ITEMS } from "@/types/navigation";

export function LoadingLayout() {
  return (
    <div className="flex min-h-dvh bg-[#0a0a0f]">
      <nav
        aria-hidden
        className="hidden w-[4.5rem] shrink-0 flex-col border-r border-white/[0.06] bg-[#0c0c12]/80 md:flex lg:w-56"
      >
        <div className="h-14 border-b border-white/[0.06]" />
        <ul className="flex flex-col gap-1 p-2">
          {NAV_ITEMS.map((item) => (
            <li
              key={item.id}
              className="h-10 rounded-xl bg-white/[0.04] lg:mx-0"
            />
          ))}
        </ul>
      </nav>
      <main className="min-w-0 flex-1 overflow-y-auto p-4 pb-24 md:p-6 md:pb-6">
        <DashboardSkeleton />
      </main>
    </div>
  );
}
