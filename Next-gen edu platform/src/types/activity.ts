export type TaskType = "lesson" | "quiz" | "assignment" | "review";

export interface LearningTask {
  id: string;
  title: string;
  course: string;
  type: TaskType;
  durationMinutes: number;
  completedAt: string;
}

export interface DayActivity {
  date: string;
  label: string;
  tooltip: string;
  minutes: number;
  tasksCompleted: number;
  tasks: Pick<LearningTask, "id" | "title" | "type">[];
}
