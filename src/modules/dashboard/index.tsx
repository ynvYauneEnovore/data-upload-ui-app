import { Routes, Route } from "react-router-dom";
import DashboardHome from "./components/DashboardHome";

export default function Dashboard() {
  return (
    <Routes>
      <Route index element={<DashboardHome />} />
    </Routes>
  );
}
