import { DashboardShell } from "@/components/dashboard/DashboardShell";
import type { ActivityCalendarData } from "@/lib/activity-data";
import { loadCourses } from "@/lib/courses";

interface CoursesContentProps {
  activityData: ActivityCalendarData;
  studentName: string;
  streakDays: number;
}

export async function CoursesContent({
  activityData,
  studentName,
  streakDays,
}: CoursesContentProps) {
  const courseData = await loadCourses();

  return (
    <DashboardShell
      courseData={courseData}
      activityData={activityData}
      studentName={studentName}
      streakDays={streakDays}
    />
  );
}
