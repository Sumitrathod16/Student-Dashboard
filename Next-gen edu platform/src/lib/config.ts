export function getStudentName(): string {
  return process.env.NEXT_PUBLIC_STUDENT_NAME?.trim() || "Alex";
}

export function getStreakDays(): number {
  const value = Number(process.env.NEXT_PUBLIC_STREAK_DAYS);
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 12;
}
