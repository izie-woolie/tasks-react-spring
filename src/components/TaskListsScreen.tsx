import { Button, Card, Label, ProgressBar } from "@heroui/react";
import { List, Plus } from "lucide-react";
import { useNavigate } from "react-router";

export default function TaskListsScreen() {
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

      <Card
        className="mb-4 w-full"
        role="button"
        aria-label="Select task list: list title"
      >
        <Card.Content>
          <div className="flex items-center">
            <List size={20} className="mr-2 opacity-40" aria-hidden="true" />
            <h2 className="text-lg font-semibold">title</h2>
          </div>
          <p className="text-sm text-gray-500">3 tasks</p>
          <ProgressBar
            value={60}
            className="mt-2"
            aria-label="Progress for list title: 29%"
          >
            <Label>Loading</Label>
            <ProgressBar.Output />
            <ProgressBar.Track>
              <ProgressBar.Fill />
            </ProgressBar.Track>
          </ProgressBar>
        </Card.Content>
      </Card>
    </div>
  );
}
