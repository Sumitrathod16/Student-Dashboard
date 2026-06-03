"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getCourseIcon } from "@/lib/icons";
import type { Course } from "@/types/course";

interface CourseCardProps {
  course: Course;
  delay?: number;
}

export function CourseCard({ course, delay = 0 }: CourseCardProps) {
  const Icon = getCourseIcon(course.icon_name);

  return (
    <BentoCard delay={delay} className="min-h-[160px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-cyan-500/5"
      />
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
            <Icon className="h-5 w-5 text-violet-400" aria-hidden />
          </div>
          <span className="text-xs font-medium text-zinc-500">{course.progress}%</span>
        </div>
        <div>
          <h2 className="line-clamp-2 text-base font-semibold text-white">{course.title}</h2>
          <p className="mt-1 text-xs text-zinc-500">In progress</p>
        </div>
        <ProgressBar progress={course.progress} delay={delay} />
      </div>
    </BentoCard>
  );
}
