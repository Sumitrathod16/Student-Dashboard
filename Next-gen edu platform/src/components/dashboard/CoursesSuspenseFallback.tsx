"use client";

import { DashboardShell } from "@/components/dashboard/DashboardShell";
import type { ActivityCalendarData } from "@/lib/activity-data";

interface CoursesSuspenseFallbackProps {
  activityData: ActivityCalendarData;
  studentName: string;
  streakDays: number;
}

export function CoursesSuspenseFallback({
  activityData,
  studentName,
  streakDays,
}: CoursesSuspenseFallbackProps) {
  return (
    <DashboardShell
      loading
      activityData={activityData}
      studentName={studentName}
      streakDays={streakDays}
    />
  );
}
