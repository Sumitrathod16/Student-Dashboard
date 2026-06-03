"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardView } from "@/components/dashboard/views/DashboardView";
import { CoursesGrid } from "@/components/dashboard/CoursesGrid";
import { CourseCardSkeleton } from "@/components/dashboard/CourseCardSkeleton";
import { SkipLink } from "@/components/ui/SkipLink";
import type { ActivityCalendarData } from "@/lib/activity-data";
import type { CoursesResult } from "@/lib/courses";

interface DashboardShellProps {
  activityData: ActivityCalendarData;
  studentName: string;
  streakDays: number;
  courseData?: CoursesResult;
  loading?: boolean;
}

export function DashboardShell({
  activityData,
  studentName,
  streakDays,
  courseData,
  loading = false,
}: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const courses = courseData?.courses ?? [];
  const source = courseData?.source ?? "mock-env";

  const coursesSlot = loading ? (
    <>
      {[0, 1, 2, 3].map((i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </>
  ) : (
    <CoursesGrid courses={courses} baseDelay={0.15} />
  );

  return (
    <div className="flex min-h-dvh bg-[#0a0a0f]">
      <SkipLink />
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.15),transparent)]"
        />
        <main
          id="main-content"
          className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden"
          tabIndex={-1}
        >
          <div className="flex-1 p-4 pb-20 md:p-5 md:pb-5 lg:p-6">
            <DashboardView
              source={source}
              activityData={activityData}
              studentName={studentName}
              streakDays={streakDays}
              coursesSlot={coursesSlot}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
