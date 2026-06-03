import type { Course } from "@/types/course";
import { MOCK_COURSES } from "@/lib/mock-courses";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type CoursesLoadSource = "supabase" | "mock-env" | "mock-missing-table";

export interface CoursesResult {
  courses: Course[];
  source: CoursesLoadSource;
}

function isMissingTableError(error: { code?: string; message?: string }): boolean {
  const message = error.message ?? "";
  const code = error.code ?? "";
  return (
    code === "PGRST205" ||
    /could not find the table/i.test(message) ||
    /schema cache/i.test(message)
  );
}

export async function loadCourses(): Promise<CoursesResult> {
  if (!isSupabaseConfigured()) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      );
    }
    return { courses: MOCK_COURSES, source: "mock-env" };
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("courses")
    .select("id, title, progress, icon_name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    if (isMissingTableError(error)) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "[courses] public.courses table not found — using mock data. Run supabase/seed.sql in the Supabase SQL Editor."
        );
        return { courses: MOCK_COURSES, source: "mock-missing-table" };
      }
      throw new Error(
        'The "courses" table is missing. Run supabase/seed.sql in your Supabase SQL Editor, then redeploy.'
      );
    }
    throw new Error(error.message);
  }

  return { courses: (data ?? []) as Course[], source: "supabase" };
}

/** @deprecated Use loadCourses() */
export async function getCourses(): Promise<Course[]> {
  const { courses } = await loadCourses();
  return courses;
}

export { isSupabaseConfigured };
