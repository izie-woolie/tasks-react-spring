import {
  Button,
  Calendar,
  Card,
  Chip,
  DateField,
  DatePicker,
  Input,
  Label,
  Spinner,
  TextArea,
} from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { TaskPriority } from "../domain/TaskPriority";
import type { TaskStatus } from "../domain/TaskStatus";
import { useCreateTask, useTask, useUpdateTask } from "../hooks/useTasks";
import axios from "axios";
import { CalendarDate, parseDate } from "@internationalized/date";

export default function CreateUpdateTaskScreen() {
  const { listId, taskId } = useParams();
  const navigateTo = useNavigate();
  const isUpdate = !!taskId;

  // use state
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
  const [status, setStatus] = useState<TaskStatus | undefined>();

  // call api hooks
  const { data: task, isPending: isLoadingTask } = useTask(
    listId ?? "",
    taskId ?? "",
  );

  const createTask = useCreateTask(listId ?? "");
  const updateTask = useUpdateTask(listId ?? "");

  // populate form once data arrives
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
      setDueDate(task.dueDate ? new Date(task.dueDate) : undefined);
      setPriority(task.priority || TaskPriority.MEDIUM);
      setStatus(task.status);
    }
  }, [task]);

  // handle submit
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!listId) return;
    setError("");

    try {
      if (isUpdate && taskId) {
        await updateTask.mutateAsync({
          taskId,
          data: { id: taskId, title, description, dueDate, priority, status },
        });
      } else {
        await createTask.mutateAsync({
          title,
          description,
          dueDate,
          priority,
          status: undefined,
        });
      }

      navigateTo(`/task-lists/${listId}`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || error.message);
      } else {
        setError("An unknown error occured!");
      }
    }
  };

  const isPending = createTask.isPending || updateTask.isPending;

  if (isUpdate && isLoadingTask) return <Spinner />;

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Button onPress={() => navigateTo(`/task-lists/${listId}`)}>
          {" "}
          <ArrowLeft size={18} />
        </Button>
        <h1 className="text-2xl font-medium">
          {isUpdate ? "Update task" : "Create task"}
        </h1>
      </div>

      {error && (
        <Card className="p-3 mb-4 bg-danger text-danger text-sm">{error}</Card>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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

        <div className="flex flex-col gap-1.5">
          <DatePicker
            value={
              dueDate
                ? parseDate(
                    `${dueDate.getFullYear()}-${String(
                      dueDate.getMonth() + 1,
                    ).padStart(2, "0")}-${String(dueDate.getDate()).padStart(
                      2,
                      "0",
                    )}`,
                  )
                : null
            }
            onChange={(newDate: CalendarDate | null) =>
              setDueDate(
                newDate
                  ? new Date(newDate.year, newDate.month - 1, newDate.day)
                  : undefined,
              )
            }
          >
            <Label className="text-sm font-medium text-muted-foreground">
              Due Date{" "}
              <span className="font-normal text-muted-foreground/60">
                (optional)
              </span>
            </Label>

            <DateField.Group>
              <DateField.Input>
                {(segment) => <DateField.Segment segment={segment} />}
              </DateField.Input>

              <DateField.Suffix>
                <DatePicker.Trigger>
                  <DatePicker.TriggerIndicator />
                </DatePicker.Trigger>
              </DateField.Suffix>
            </DateField.Group>

            <DatePicker.Popover>
              <Calendar aria-label="Choose due date">
                <Calendar.Header>
                  <Calendar.Heading />
                  <Calendar.NavButton slot="previous" />
                  <Calendar.NavButton slot="next" />
                </Calendar.Header>

                <Calendar.Grid>
                  <Calendar.GridHeader>
                    {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
                  </Calendar.GridHeader>

                  <Calendar.GridBody>
                    {(date) => <Calendar.Cell date={date} />}
                  </Calendar.GridBody>
                </Calendar.Grid>
              </Calendar>
            </DatePicker.Popover>
          </DatePicker>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.values(TaskPriority).map((p) => (
            <Chip
              key={p}
              color={priority === p ? "accent" : "default"}
              variant={priority === p ? "primary" : "secondary"}
              onClick={() => setPriority(p)}
              className="cursor-pointer"
            >
              {p[0] + p.slice(1).toLowerCase()} Priority
            </Chip>
          ))}
        </div>
        <Button type="submit" isPending={isPending} className="w-full">
          {isUpdate ? "Update task" : "Create task"}
        </Button>
      </form>
    </div>
  );
}
