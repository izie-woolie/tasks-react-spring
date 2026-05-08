import {
  Button,
  ProgressBar,
  Table,
  TableBody,
  TableColumn,
  TableHeader,
} from "@heroui/react";
import { ArrowLeft, Edit, Minus, Plus } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useTaskList } from "../hooks/useTaskLists";

export default function TaskListScreen() {
  const { listId } = useParams();
  const navigate = useNavigate();

  const { data: taskList } = useTaskList(listId ?? "");
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex w-full items-center justify-between mb-6">
        <Button
          isIconOnly
          aria-label="Go back to task lists"
          onPress={() => navigate("/")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <h1 className="text-2xl font-medium mx-4">Unknown Task List</h1>

        <Button
          aria-label="Edit task list"
          onPress={() => console.log("Implement later")}
          isIconOnly
        >
          <Edit className="h-4 w-4" />
        </Button>
      </div>

      <ProgressBar
        value={60}
        className="mb-4 bg-blue-500"
        aria-label="Task completion progress"
      />
      <Button
        onPress={() => navigate(`/task-lists/${listId}/new-task`)}
        aria-label="Add new task"
        className="mb-4 w-full"
      >
        <Plus className="h-4 w-4" /> Add Task
      </Button>
      {/* <div className="border rounded-lg overflow-hidden">
        <Table className="w-full" aria-label="Tasks list">
          <TableHeader>
            <TableColumn>Completed</TableColumn>
            <TableColumn>Title</TableColumn>
            <TableColumn>Priority</TableColumn>
            <TableColumn>Due Date</TableColumn>
            <TableColumn>Actions</TableColumn>
          </TableHeader>
          <TableBody
            renderEmptyState={() => <div>"No tasks yet - add one above"</div>}
          ></TableBody>
        </Table>
      </div> */}
      <div className="flex justify-end">
        <Button
          className="bg-danger"
          onPress={() => console.log("Implement later")}
          // isPending=
          aria-label="Delete current task list"
        >
          <Minus size={20} />
          Delete task list
        </Button>
      </div>
    </div>
  );
}
