export const TaskStatus = {
  OPEN: "OPEN",
  CLOSED: "CLOSED",
} as const;

export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];

export function isTaskStatus(value: unknown): value is TaskStatus {
  return Object.values(TaskStatus).includes(value as TaskStatus);
}
