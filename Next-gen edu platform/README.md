# Next-Gen Learning Dashboard

High-fidelity **Student Dashboard** prototype for the Frontend Intern Challenge: dark bento layout, Framer Motion, live Supabase courses, and responsive sidebar navigation.

## Tech stack

| Requirement | Implementation |
|-------------|----------------|
| Framework | Next.js 15 (App Router) |
| Database | Supabase PostgreSQL |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion (spring physics, `layoutId`) |
| Icons | Lucide React |

## Getting started

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run [`supabase/seed.sql`](./supabase/seed.sql) in **SQL Editor**.
3. Copy **Project URL** and **anon key** from **Settings → API**.

### 2. Environment

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes |  https://wqcnwibosvfeiaasjeag.supabase.co|
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes |heyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndxY253aWJvc3ZmZWlYXNqZWFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzMzMzNzYsImV4cCI6MjA5NTkwOTM3Nn0.2L3FyWSReSaba-F546fYq9ilUoQptSCSxj8tcHny2eg |
| `NEXT_PUBLIC_STUDENT_NAME` | No | Hero greeting name (default: Alex) |
| `NEXT_PUBLIC_STREAK_DAYS` | No | Streak count (default: 12) |

### 3. Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Architectural choices

**Single-page bento dashboard.** The spec calls for one student dashboard—not multiple routes—so the UI is a sidebar plus a responsive bento grid (hero, course tiles, activity heatmap). Navigation is present for layout and motion demos (`layoutId` highlight) but does not swap views.

**Data boundary at Supabase.** Only `courses` is fetched live. Hero copy (name, streak) and the 12-week activity heatmap are built on the server from config and deterministic mock logic so the page stays fast and does not require extra tables for the prototype.

**Modular components.** Reusable primitives (`BentoCard`, `ProgressBar`, `Skeleton`) sit under `components/ui/`; dashboard-specific pieces (`HeroTile`, `CourseCard`, `ActivityTile`, `Sidebar`) stay under `components/dashboard/`. Course icons are resolved from the `icon_name` string via a small Lucide map in `lib/icons.ts`.

**Motion without layout shift.** Tile entrance and hover use `opacity` and `transform` (scale, `translateY`, `scaleX` on the progress bar). Spring settings match the brief (`stiffness: 300`, `damping: 20`). Sidebar active state uses Framer `layoutId` for a sliding highlight.

**Resilient local dev.** `loadCourses()` returns mock data when env vars or the `courses` table are missing (development only), with a `SetupBanner` explaining what to fix. Production still fails clearly if Supabase is misconfigured.

## Server / client component split

```
page.tsx (Server)
  ├── buildActivityCalendar(referenceDate)  → serializable snapshot
  ├── getStudentName() / getStreakDays()
  └── <Suspense fallback={CoursesSuspenseFallback}>
        └── CoursesContent (async Server)   → await loadCourses()
              └── DashboardShell ("use client")
                    ├── Sidebar, collapse state
                    ├── DashboardView + tiles (client motion)
                    └── coursesSlot from server props
```

| Layer | Role |
|-------|------|
| **`app/page.tsx`** | Server Component: prepares activity/config props once, wraps async course fetch in `<Suspense>`. |
| **`CoursesContent`** | Async Server Component: calls `loadCourses()` with `@supabase/ssr`, passes `CoursesResult` to the shell. |
| **`CoursesSuspenseFallback`** | Client shell with skeleton course cards while the server fetch is in flight. |
| **`DashboardShell` and below** | Client Components: Framer Motion, sidebar collapse, interactive cards. No Supabase calls in the browser. |
| **`lib/supabase/server.ts`** | Server-only Supabase client (cookies via `@supabase/ssr`). |

Props crossing the boundary are plain JSON: `Course[]`, `ActivityCalendarData`, strings, and numbers. That keeps secrets on the server and avoids hydration surprises from fetching dates on the client.

`export const dynamic = "force-dynamic"` on the home page ensures course data is not statically cached at build time when env vars are only available at runtime (e.g. on Vercel).

## Challenges faced

1. **Supabase setup friction.** New projects often connect before `seed.sql` is run, which triggers `PGRST205` / “table not found” errors. I added typed detection for missing-table errors, dev-only mock fallback, and inline setup banners so reviewers can still see the UI while fixing the database.

2. **Hydration and dates.** Activity heatmap data depends on dates. Generating it in a Client Component would differ between server and client. Building `buildActivityCalendar()` on the server with a single `referenceDate` from `page.tsx` keeps the first paint consistent.

3. **Loading UX inside Suspense.** The fallback must mirror the real layout (sidebar + skeleton grid) so there is no layout jump when courses arrive. `CoursesSuspenseFallback` reuses `DashboardShell` with a `loading` flag and `CourseCardSkeleton` tiles.

4. **Hydration warnings on `<html>`.** A browser extension injected `data-theme` and inline styles on `<html>`, causing attribute mismatches. `suppressHydrationWarning` on `<html>` and `<body>` documents that escape hatch without hiding real app bugs elsewhere.

5. **Responsive sidebar.** Tablet (768–1024px) needs icon-only nav while desktop supports collapse. CSS width breakpoints (`md:w-[4.5rem]`, `lg:w-56`) separate tablet behavior from the desktop chevron toggle.

## Deploy (Vercel)

1. Push to a **public** GitHub repository.
2. Import in [Vercel](https://vercel.com) and add env vars from `.env.example`.
3. Deploy.

## Project structure

```
src/
├── app/                 # page, loading, error, globals
├── components/
│   ├── dashboard/       # DashboardShell, tiles, Sidebar, Suspense loaders
│   └── ui/              # BentoCard, ProgressBar, Skeleton, SkipLink
├── lib/                 # courses, activity-data, supabase, config
└── types/               # Course, activity, navigation
supabase/seed.sql        # Schema + seed rows
```

## License

MIT — challenge submission prototype.
