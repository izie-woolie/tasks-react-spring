import {
  Button,
  Card,
  ErrorMessage,
  Label,
  ProgressBar,
  Skeleton,
} from "@heroui/react";
import { List, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useTaskLists } from "../hooks/useTaskLists";

export default function TaskListsScreen() {
  const { data: taskLists, isPending, error } = useTaskLists();

  const navigateTo = useNavigate();

  const handleCreateTaskList = () => {
    navigateTo("/new-task-list");
  };
  return (
    <div className="p-4 max-w-sm w-full">
      <h1 className="text-2xl font-bold mb-4 pr-2">My Task Lists</h1>
      <Button
        onPress={handleCreateTaskList}
        className="w-full mb-8"
        aria-label="Create New Task List"
      >
        <Plus />
        Create New Task List
      </Button>
      {isPending && <Skeleton className="h-32 rounded-lg" />}
      {error && <ErrorMessage>{error.message}</ErrorMessage>}
      {taskLists?.map((list) => (
        <Link to={`/task-lists/${list.id}`}>
          <Card
            key={list.id}
            className="mb-4 w-full"
            role="button"
            aria-label={`Select task list: ${list.title}`}
          >
            <Card.Content>
              <div className="flex items-center">
                <List
                  size={20}
                  className="mr-2 opacity-40"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-semibold">{list.title}</h2>
              </div>
              <p className="text-sm text-gray-500">{list.count} tasks</p>
              <ProgressBar
                value={
                  (Number.isFinite(Number(list.progress))
                    ? Number(list.progress)
                    : 0) * 100
                }
                className="mt-2"
                aria-label={`Progress for ${list.title}: ${
                  (Number.isFinite(Number(list.progress))
                    ? Number(list.progress)
                    : 0) * 100
                }%`}
              >
                <Label>Progress</Label>
                <ProgressBar.Output />
                <ProgressBar.Track>
                  <ProgressBar.Fill />
                </ProgressBar.Track>
              </ProgressBar>
            </Card.Content>
          </Card>
        </Link>
      ))}
    </div>
  );
}
