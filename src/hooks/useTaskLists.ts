import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { taskListApi } from "../api/taskListApi";
import type TaskList from "../domain/TaskList";

export const taskListKeys = {
  all: ["taskLists"] as const,
  detail: (id: string) => ["taskLists", id] as const,
};

export function useTaskLists() {
  return useQuery({
    queryKey: taskListKeys.all,
    queryFn: taskListApi.fetchAll,
  });
}

export function useTaskList(id: string) {
  return useQuery({
    queryKey: taskListKeys.detail(id),
    queryFn: () => taskListApi.getOne(id),
    enabled: !!id,
  });
}

export function useCreateTaskList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<TaskList, "id">) => taskListApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: taskListKeys.all }),
  });
}

export function useUpdateTaskList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TaskList }) =>
      taskListApi.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: taskListKeys.all });
      qc.invalidateQueries({ queryKey: taskListKeys.detail(id) });
    },
  });
}

export function useDeleteTaskList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => taskListApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: taskListKeys.all }),
  });
}
