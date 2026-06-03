"use client";

import type { ReactNode } from "react";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { HeroTile } from "@/components/dashboard/HeroTile";
import { SetupBanner } from "@/components/dashboard/SetupBanner";
import type { ActivityCalendarData } from "@/lib/activity-data";
import type { CoursesLoadSource } from "@/lib/courses";

interface DashboardViewProps {
  coursesSlot: ReactNode;
  source: CoursesLoadSource;
  activityData: ActivityCalendarData;
  studentName: string;
  streakDays: number;
}

export function DashboardView({
  coursesSlot,
  source,
  activityData,
  studentName,
  streakDays,
}: DashboardViewProps) {
  return (
    <section
      className="grid w-full max-w-[1600px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5"
      aria-label="Dashboard bento grid"
    >
      {source !== "supabase" && <SetupBanner source={source} />}
      <HeroTile delay={0} studentName={studentName} streak={streakDays} />
      {coursesSlot}
      <ActivityTile delay={0.5} data={activityData} />
    </section>
  );
}
