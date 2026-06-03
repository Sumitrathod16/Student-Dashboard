import type { DayActivity, LearningTask, TaskType } from "@/types/activity";

const WEEKS_TO_SHOW = 12;

const TASK_TEMPLATES: {
  title: string;
  course: string;
  type: TaskType;
  durationMinutes: number;
}[] = [
  { title: "useEffect cleanup patterns", course: "Advanced React Patterns", type: "lesson", durationMinutes: 22 },
  { title: "Module 3 quiz", course: "Advanced React Patterns", type: "quiz", durationMinutes: 15 },
  { title: "Gradient descent notebook", course: "Machine Learning Fundamentals", type: "assignment", durationMinutes: 35 },
  { title: "Spacing & typography tokens", course: "UI/UX Design Systems", type: "lesson", durationMinutes: 18 },
  { title: "Normalization drill", course: "Database Architecture", type: "quiz", durationMinutes: 12 },
  { title: "Figma component audit", course: "UI/UX Design Systems", type: "assignment", durationMinutes: 28 },
  { title: "Custom hooks deep dive", course: "Advanced React Patterns", type: "lesson", durationMinutes: 25 },
  { title: "Neural nets intro video", course: "Machine Learning Fundamentals", type: "lesson", durationMinutes: 20 },
  { title: "Index strategy review", course: "Database Architecture", type: "review", durationMinutes: 14 },
  { title: "Accessibility checklist", course: "UI/UX Design Systems", type: "review", durationMinutes: 10 },
];

function formatDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function pickTasksForDay(date: Date, count: number): LearningTask[] {
  const daySeed = date.getDate() + date.getMonth() * 31;
  const tasks: LearningTask[] = [];

  for (let i = 0; i < count; i++) {
    const template = TASK_TEMPLATES[(daySeed + i * 3) % TASK_TEMPLATES.length];
    const completed = new Date(date);
    completed.setHours(9 + i * 2, 15 + (daySeed % 40), 0, 0);

    tasks.push({
      id: `${formatDateKey(date)}-${i}`,
      ...template,
      completedAt: completed.toISOString(),
    });
  }

  return tasks;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

function dayLabel(date: Date): string {
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

function dayTooltip(label: string, minutes: number, tasksCompleted: number): string {
  if (tasksCompleted > 0) {
    return `${label}: ${minutes} min, ${tasksCompleted} task${tasksCompleted > 1 ? "s" : ""}`;
  }
  return `${label}: No activity`;
}

function buildDayActivity(date: Date): DayActivity {
  const daySeed = date.getDate() + date.getMonth();
  const dayOfWeek = date.getDay();
  const activityLevel = (daySeed * 7 + dayOfWeek) % 10;
  const dateKey = formatDateKey(date);

  if (activityLevel <= 2) {
    return {
      date: dateKey,
      label: dayLabel(date),
      tooltip: dayTooltip(dayLabel(date), 0, 0),
      minutes: 0,
      tasksCompleted: 0,
      tasks: [],
    };
  }

  const taskCount = activityLevel > 7 ? 3 : activityLevel > 5 ? 2 : 1;
  const dayTasks = pickTasksForDay(date, taskCount);
  const minutes = dayTasks.reduce((sum, t) => sum + t.durationMinutes, 0);

  return {
    date: dateKey,
    label: dayLabel(date),
    tooltip: dayTooltip(dayLabel(date), minutes, dayTasks.length),
    minutes,
    tasksCompleted: dayTasks.length,
    tasks: dayTasks.map(({ id, title, type }) => ({ id, title, type })),
  };
}

export interface ActivityCalendarData {
  weeks: DayActivity[][];
  dayLabels: string[];
  recentTasks: (LearningTask & { relativeTime: string })[];
  totalMinutes: number;
  totalTasks: number;
}

/** Last 12 weeks: Sun–Sat rows, one column per week, plus recent completed tasks. */
export function buildActivityCalendar(referenceDateIso: string): ActivityCalendarData {
  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const refDate = new Date(referenceDateIso);
  const today = new Date(refDate);
  today.setHours(0, 0, 0, 0);
  const nowMs = refDate.getTime();

  const rangeStart = new Date(today);
  rangeStart.setDate(rangeStart.getDate() - WEEKS_TO_SHOW * 7);
  rangeStart.setDate(rangeStart.getDate() - rangeStart.getDay());

  const weeks: DayActivity[][] = [];
  const allTasks: LearningTask[] = [];
  let currentWeek: DayActivity[] = [];
  const cursor = new Date(rangeStart);

  while (cursor <= today) {
    const day = buildDayActivity(cursor);
    if (day.tasksCompleted > 0) {
      const fullTasks = pickTasksForDay(cursor, day.tasksCompleted);
      allTasks.push(...fullTasks);
    }
    currentWeek.push(day);

    if (cursor.getDay() === 6) {
      weeks.push(currentWeek);
      currentWeek = [];
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const recentTasks = allTasks
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 4)
    .map((task) => ({
      ...task,
      relativeTime: formatRelativeTime(task.completedAt, nowMs),
    }));

  const flatDays = weeks.flat();
  const totalMinutes = flatDays.reduce((sum, d) => sum + d.minutes, 0);
  const totalTasks = flatDays.reduce((sum, d) => sum + d.tasksCompleted, 0);

  return { weeks, dayLabels, recentTasks, totalMinutes, totalTasks };
}

export function formatRelativeTime(iso: string, nowMs: number): string {
  const diff = nowMs - new Date(iso).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
}

export function intensityForMinutes(minutes: number): number {
  if (minutes === 0) return 0;
  if (minutes < 20) return 1;
  if (minutes < 40) return 2;
  if (minutes < 60) return 3;
  return 4;
}
