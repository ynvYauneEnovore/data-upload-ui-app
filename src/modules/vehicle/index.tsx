import { Routes, Route } from "react-router-dom";
import ListoVehicle from "./components/ListVehicle";

export default function Users() {
  return (
    <Routes>
      <Route index element={<ListoVehicle />} />
    </Routes>
  );
}
