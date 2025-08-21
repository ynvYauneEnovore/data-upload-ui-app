import { Routes, Route } from "react-router-dom";
import ListRate from "./components/ListRate";

export default function Users() {
  return (
    <Routes>
      <Route index element={<ListRate />} />
    </Routes>
  );
}
