"use client";

import { CourseCard } from "./CourseCard";
import type { Course } from "@/types/course";

interface CoursesGridProps {
  courses: Course[];
  baseDelay?: number;
}

export function CoursesGrid({ courses, baseDelay = 0 }: CoursesGridProps) {
  if (courses.length === 0) {
    return (
      <p className="col-span-full rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-500">
        No courses found. Add rows to your Supabase <code className="text-violet-400">courses</code>{" "}
        table.
      </p>
    );
  }

  return (
    <>
      {courses.map((course, index) => (
        <CourseCard
          key={course.id}
          course={course}
          delay={baseDelay + index * 0.08}
        />
      ))}
    </>
  );
}
