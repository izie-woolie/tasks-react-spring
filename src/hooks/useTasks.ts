import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { taskApi } from "../api/taskListApi";
import type Task from "../domain/Task";

export const taskKeys = {
  all: (taskListId: string) => ["tasks", taskListId] as const,
  detail: (taskListId: string, taskId: string) =>
    ["tasks", taskListId, taskId] as const,
};

export function useTasks(taskListId: string) {
  return useQuery({
    queryKey: taskKeys.all(taskListId),
    queryFn: () => taskApi.fetchAll(taskListId),
    enabled: !!taskListId,
  });
}

export function useTask(taskListId: string, taskId: string) {
  return useQuery({
    queryKey: taskKeys.detail(taskListId, taskId),
    queryFn: () => taskApi.getOne(taskListId, taskId),
    enabled: !!taskListId && !!taskId,
  });
}

export function useCreateTask(taskListId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Task, "id" | "taskListId">) =>
      taskApi.create(taskListId, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: taskKeys.all(taskListId) }),
  });
}

export function useUpdateTask(taskListId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, data }: { taskId: string; data: Task }) =>
      taskApi.update(taskListId, taskId, data),
    onSuccess: (_, { taskId }) => {
      qc.invalidateQueries({ queryKey: taskKeys.all(taskListId) });
      qc.invalidateQueries({ queryKey: taskKeys.detail(taskListId, taskId) });
    },
  });
}

export function useDeleteTask(taskListId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (taskId: string) => taskApi.remove(taskListId, taskId),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: taskKeys.all(taskListId) }),
  });
}
