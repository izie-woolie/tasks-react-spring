import axios from "axios";
import type TaskList from "../domain/TaskList";
import type Task from "../domain/Task";

const json = { headers: { "Content-Type": "application/json" } };
const base = "/api/task-lists";

export const taskListApi = {
  fetchAll: () => axios.get<TaskList[]>(base, json).then((r) => r.data),
  getOne: (id: string) =>
    axios.get<TaskList>(`${base}/${id}`, json).then((r) => r.data),
  create: (data: Omit<TaskList, "id">) =>
    axios.post<TaskList>(base, data, json).then((r) => r.data),
  update: (id: string, data: TaskList) =>
    axios.put<TaskList>(`${base}/${id}`, data, json).then((r) => r.data),
  remove: (id: string) => axios.delete(`${base}/${id}`, json),
};

export const taskApi = {
  fetchAll: (taskListId: string) =>
    axios.get<Task[]>(`${base}/${taskListId}/tasks`, json).then((r) => r.data),
  getOne: (taskListId: string, taskId: string) =>
    axios
      .get<Task>(`${base}/${taskListId}/tasks/${taskId}`, json)
      .then((r) => r.data),
  create: (taskListId: string, data: Omit<Task, "id" | "taskListId">) =>
    axios
      .post<Task>(`${base}/${taskListId}/tasks`, data, json)
      .then((r) => r.data),
  update: (taskListId: string, taskId: string, data: Task) =>
    axios
      .put<Task>(`${base}/${taskListId}/tasks/${taskId}`, data, json)
      .then((r) => r.data),
  remove: (taskListId: string, taskId: string) =>
    axios.delete(`${base}/${taskListId}/tasks/${taskId}`, json),
};
