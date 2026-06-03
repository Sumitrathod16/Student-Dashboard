import type { Course } from "@/types/course";

/** Matches supabase/seed.sql — used when env vars are not set (local dev only). */
export const MOCK_COURSES: Course[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code2",
    created_at: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    title: "Machine Learning Fundamentals",
    progress: 42,
    icon_name: "Brain",
    created_at: "2025-01-02T00:00:00.000Z",
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    title: "UI/UX Design Systems",
    progress: 88,
    icon_name: "Palette",
    created_at: "2025-01-03T00:00:00.000Z",
  },
  {
    id: "00000000-0000-4000-8000-000000000004",
    title: "Database Architecture",
    progress: 31,
    icon_name: "Database",
    created_at: "2025-01-04T00:00:00.000Z",
  },
];
