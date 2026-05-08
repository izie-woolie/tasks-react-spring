import type { TaskStatus } from "./TaskStatus";
import type { TaskPriority } from "./TaskPriority";

export default interface Task {
  id: string | undefined;
  title: string;
  description: string;
  dueDate: Date | undefined;
  priority: TaskPriority;
  status: TaskStatus | undefined;
}
