import { BrowserRouter, Route, Routes } from "react-router";
import TaskListsScreen from "./components/TaskListsScreen";
import CreateUpdateTaskListScreen from "./components/CreateUpdateTaskListScreen";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskListsScreen />} />

        <Route path="/new-task-list" element={<CreateUpdateTaskListScreen />} />
      </Routes>
    </BrowserRouter>
  );
}
