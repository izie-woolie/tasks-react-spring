import { BrowserRouter, Route, Routes } from "react-router";
import Test from "./components/TaskLists";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Test />} />
        <Route path="/new-task-list" element={<Test />} />
      </Routes>
    </BrowserRouter>
  );
}
