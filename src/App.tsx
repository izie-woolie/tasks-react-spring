import { BrowserRouter, Route, Routes } from "react-router";
import TaskListsScreen from "./components/TaskListsScreen";
import CreateUpdateTaskListScreen from "./components/CreateUpdateTaskListScreen";
import TaskListScreen from "./components/TaskListScreen";
import CreateUpdateTaskScreen from "./components/CreateUpdateTaskScreen";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskListsScreen />} />

        <Route path="/new-task-list" element={<CreateUpdateTaskListScreen />} />

        <Route
          path="/edit-task-list/:listId"
          element={<CreateUpdateTaskListScreen />}
        />

        <Route path="/task-lists/:listId" element={<TaskListScreen />} />
        <Route
          path="/task-lists/:listId/new-task"
          element={<CreateUpdateTaskScreen />}
        />
        <Route
          path="/task-lists/:listId/edit-task/:taskId"
          element={<CreateUpdateTaskScreen />}
        />
      </Routes>
    </BrowserRouter>
  );
}
