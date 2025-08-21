import { Routes, Route } from "react-router-dom";
import ListCustomer from "./components/ListCustomer";

export default function Customer() {
  return (
    <Routes>
      <Route index element={<ListCustomer />} />
    </Routes>
  );
}
