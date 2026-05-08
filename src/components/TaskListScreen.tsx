import {
  Button,
  Checkbox,
  Label,
  ProgressBar,
  Skeleton,
  Table,
} from "@heroui/react";
import { ArrowLeft, Edit, Minus, Plus, Trash } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useDeleteTaskList, useTaskList } from "../hooks/useTaskLists";
import { useDeleteTask, useTasks, useUpdateTask } from "../hooks/useTasks";
import { TaskStatus } from "../domain/TaskStatus";
import type Task from "../domain/Task";
import { useMemo } from "react";

export default function TaskListScreen() {
  const { listId } = useParams();
  const navigateTo = useNavigate();

  const { data: taskList, isPending: isLoadingList } = useTaskList(
    listId ?? "",
  );

  const { data: tasks = [], isPending: isLoadingTasks } = useTasks(
    listId ?? "",
  );

  const isLoadingPending = isLoadingList || isLoadingTasks;

  const deleteTaskList = useDeleteTaskList();
  const updateTask = useUpdateTask(listId ?? "");
  const deleteTask = useDeleteTask(listId ?? "");

  const toggleStatus = (task: Task) => {
    updateTask.mutate({
      taskId: task.id!,
      data: {
        ...task,
        status:
          task.status === TaskStatus.CLOSED
            ? TaskStatus.OPEN
            : TaskStatus.CLOSED,
      },
    });
  };

  const handleDeleteTaskList = async () => {
    if (!listId) return;
    await deleteTaskList.mutateAsync(listId);
    navigateTo("/");
  };

  const formattedDate = (date: Date) => {
    const formatted = new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    }).format(new Date(date));

    return formatted;
  };

  const completionPercentage = useMemo(() => {
    if (!tasks.length) return 0;
    const closedCount = tasks.filter(
      (t) => t.status === TaskStatus.CLOSED,
    ).length;
    return (closedCount / tasks.length) * 100;
  }, [tasks]);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex w-full items-center justify-between mb-6">
        {isLoadingPending && <Skeleton className="h-32 rounded-lg" />}
        <Button
          isIconOnly
          aria-label="Go back to task lists"
          onPress={() => navigateTo("/")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <h1 className="text-2xl font-medium mx-4">
          {taskList?.title ?? "Unknown task list"}
        </h1>

        <Button
          aria-label="Edit task list"
          onPress={() => navigateTo(`/edit-task-list/${listId}`)}
          isIconOnly
        >
          <Edit className="h-4 w-4" />
        </Button>
      </div>

      <ProgressBar
        value={completionPercentage}
        className="mb-4"
        aria-label="Task completion progress"
      >
        <Label>Progress</Label>
        <ProgressBar.Output />
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>

      <Button
        onPress={() => navigateTo(`/task-lists/${listId}/new-task`)}
        aria-label="Add new task"
        className="mb-4 w-full"
      >
        <Plus className="h-4 w-4" /> Add Task
      </Button>

      <Table className="mb-4">
        <Table.ScrollContainer>
          <Table.Content aria-label="Tasks list">
            <Table.Header>
              <Table.Column isRowHeader>Completed</Table.Column>
              <Table.Column isRowHeader>Title</Table.Column>
              <Table.Column isRowHeader>Priority</Table.Column>
              <Table.Column isRowHeader>Due Date</Table.Column>
              <Table.Column isRowHeader>Actions</Table.Column>
            </Table.Header>
            <Table.Body items={tasks} renderEmptyState={() => ""}>
              {(task) =>
                isLoadingPending ? (
                  <Skeleton className="h-32 rounded-lg" />
                ) : (
                  <Table.Row id={task.id}>
                    <Table.Cell>
                      <Checkbox
                        id="completed-selection"
                        isSelected={task.status == TaskStatus.CLOSED}
                        onChange={() => toggleStatus(task)}
                      >
                        <Checkbox.Control className="size-5 bg-gray-500">
                          <Checkbox.Indicator />
                        </Checkbox.Control>
                      </Checkbox>
                    </Table.Cell>
                    <Table.Cell>{task.title}</Table.Cell>
                    <Table.Cell>
                      {task.priority[0] + task.priority.slice(1).toLowerCase()}
                    </Table.Cell>
                    <Table.Cell>{formattedDate(task.dueDate!)}</Table.Cell>
                    <Table.Cell>
                      <div className="flex gap-2">
                        <Button
                          isIconOnly
                          aria-label={`Delete ${task.title}`}
                          onPress={() =>
                            navigateTo(
                              `/task-lists/${listId}/edit-task/${task.id}`,
                            )
                          }
                        >
                          <Edit className="h-4 w-4" />
                        </Button>

                        <Button
                          className="bg-danger"
                          isIconOnly
                          aria-label={`Delete ${task.title}`}
                          onPress={() => deleteTask.mutate(task.id!)}
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                )
              }
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      <div className="flex justify-end">
        <Button
          className="bg-danger"
          onPress={handleDeleteTaskList}
          aria-label="Delete current task list"
        >
          <Minus size={20} />
          Delete task list
        </Button>
      </div>
    </div>
  );
}
