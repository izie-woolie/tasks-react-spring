import type Task from "./Task";

export default interface TaskList {
  id: string | undefined;
  title: string;
  description: string | undefined;
  count: number | undefined;
  progress: number | undefined;
  tasks: Task[] | undefined;
}
