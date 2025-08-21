import { Routes, Route } from "react-router-dom";
import ListDriver from "./components/ListDirver";

export default function Driver() {
  return (
    <Routes>
      <Route index element={<ListDriver />} />
    </Routes>
  );
}
