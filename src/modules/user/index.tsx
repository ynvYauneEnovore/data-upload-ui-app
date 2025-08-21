import { Routes, Route } from "react-router-dom";
import ListoUSer from "./components/ListUser";

export default function Users() {
  return (
    <Routes>
      <Route index element={<ListoUSer />} />
    </Routes>
  );
}
