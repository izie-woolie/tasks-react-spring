import { Button, Card, Input, Label, Skeleton, TextArea } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  useCreateTaskList,
  useTaskList,
  useUpdateTaskList,
} from "../hooks/useTaskLists";
import type TaskList from "../domain/TaskList";
import axios from "axios";

export default function CreateUpdateTaskListScreen() {
  const { listId } = useParams();
  const navigateTo = useNavigate();
  const isUpdate = !!listId;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState<string | undefined>("");
  const [error, setError] = useState("");

  // call api hooks
  // Fetch existing task list if editing = useTaskList has `enabled: !!id` built in
  const { data: taskList } = useTaskList(listId ?? "");

  const createTaskList = useCreateTaskList();
  const updateTaskList = useUpdateTaskList();

  // populate form once data arrives
  useEffect(() => {
    if (taskList) {
      setTitle(taskList.title);
      setDescription(taskList.description);
    }
  }, [taskList]);

  // handle submit
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (isUpdate && listId) {
        const toUpdateTaskList: TaskList = {
          id: listId,
          title,
          description,
          count: undefined,
          progress: undefined,
          tasks: undefined,
        };
        await updateTaskList.mutateAsync({
          id: listId!,
          data: toUpdateTaskList,
        });
      } else {
        await createTaskList.mutateAsync({
          title,
          description,
          count: undefined,
          progress: undefined,
          tasks: undefined,
        });
      }

      navigateTo("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || error.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const isPending = createTaskList.isPending || updateTaskList.isPending;

  return isPending ? (
    <Skeleton className="h-32 rounded-lg" />
  ) : (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Button onPress={() => navigateTo("/")} aria-label="Go back">
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-2xl font-bold">
          {isUpdate ? "Update task list" : "Create Task List"}
        </h1>
      </div>
      {error && (
        <Card className="p-3 mb-4 bg-danger-50 text-danger text-sm">
          {error}
        </Card>
      )}
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="task-title" className="text-sm font-medium">
            Title
          </Label>
          <Input
            id="task-title"
            placeholder="Enter task list title"
            className="focus-visible:bg-gray-800"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            fullWidth
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="task-description"
            className="text-sm font-medium text-muted-foreground"
          >
            Description{" "}
            <span className="font-normal text-muted-foreground/60">
              (optional)
            </span>
          </Label>
          <TextArea
            id="task-description"
            placeholder="Enter task list description"
            className="focus-visible:bg-gray-800"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            fullWidth
          />
        </div>

        <div className="flex justify-end pt-1">
          <Button type="submit" isPending={isPending}>
            {isUpdate ? "Update task list" : "Create task list"}
          </Button>
        </div>
      </form>
    </div>
  );
}
