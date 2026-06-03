import { Suspense } from "react";
import { CoursesContent } from "@/components/dashboard/CoursesContent";
import { CoursesSuspenseFallback } from "@/components/dashboard/CoursesSuspenseFallback";
import { buildActivityCalendar } from "@/lib/activity-data";
import { getStreakDays, getStudentName } from "@/lib/config";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const referenceDate = new Date().toISOString();
  const activityData = buildActivityCalendar(referenceDate);
  const studentName = getStudentName();
  const streakDays = getStreakDays();

  return (
    <Suspense
      fallback={
        <CoursesSuspenseFallback
          activityData={activityData}
          studentName={studentName}
          streakDays={streakDays}
        />
      }
    >
      <CoursesContent
        activityData={activityData}
        studentName={studentName}
        streakDays={streakDays}
      />
    </Suspense>
  );
}
