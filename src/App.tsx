import { BrowserRouter, Route, Routes } from "react-router";
import TaskListsScreen from "./components/TaskListsScreen";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskListsScreen />} />
        <Route path="/new-task-list" element={<TaskListsScreen />} />
      </Routes>
    </BrowserRouter>
  );
}
