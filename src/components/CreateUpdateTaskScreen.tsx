import { Button, Chip, DatePicker, Input, TextArea } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { TaskPriority } from "../domain/TaskPriority";
import type { TaskStatus } from "../domain/TaskStatus";

export default function CreateUpdateTaskScreen() {
  const { listId, taskId } = useParams();
  const navigateTo = useNavigate();
  const isUpdate = !!taskId;

  // use state
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [priority, setPriority] = useState(TaskPriority.MEDIUM);
  const [status, setStatus] = useState<TaskStatus | undefined>();

  // call api hooks
  // const { data: task, isPending } = null;

  // populate form once data arrives
  // handle submit
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
  };
  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Button onPress={() => navigateTo(`/task-lists/${listId}`)}>
          {" "}
          <ArrowLeft size={18} />
        </Button>
        <h1 className="text-2xl font-medium">Create Task</h1>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input />
        <TextArea />
        <DatePicker />
        <Chip>Priority</Chip>
        <Button />
      </form>
    </div>
  );
}
