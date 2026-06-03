import type { CoursesLoadSource } from "@/lib/courses";

interface SetupBannerProps {
  source: CoursesLoadSource;
}

export function SetupBanner({ source }: SetupBannerProps) {
  if (source === "supabase") {
    return null;
  }

  if (source === "mock-env") {
    return (
      <aside
        className="col-span-full rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100/90"
        role="status"
      >
        <strong className="font-medium text-amber-200">Demo mode:</strong> Add{" "}
        <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">.env.local</code> with
        your Supabase URL and anon key to load live data.
      </aside>
    );
  }

  return (
    <aside
      className="col-span-full rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100/90"
      role="status"
    >
      <strong className="font-medium text-amber-200">Setup required:</strong> Supabase is
      connected, but the <code className="rounded bg-black/30 px-1 text-xs">courses</code>{" "}
      table does not exist yet. In your Supabase dashboard open{" "}
      <strong>SQL Editor</strong>, paste and run{" "}
      <code className="rounded bg-black/30 px-1 text-xs">supabase/seed.sql</code>, then
      refresh this page.
    </aside>
  );
}
