import { Button, Input, Label, TextArea } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

export default function CreateUpdateTaskListScreen() {
  const navigateTo = useNavigate();

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Button onPress={() => navigateTo("/")} aria-label="Go back">
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-2xl font-bold">Create Task List</h1>
      </div>

      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="task-title"
            className="text-sm font-medium text-muted-foreground"
          >
            Title
          </Label>
          <Input
            id="task-title"
            placeholder="Enter task list title"
            value={""}
            onChange={() => console.log("hello")}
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
            value=""
            onChange={() => console.log("hello2")}
            rows={4}
            fullWidth
          />
        </div>

        <div className="flex justify-end pt-1">
          <Button type="submit">Create task list</Button>
        </div>
      </form>
    </div>
  );
}
