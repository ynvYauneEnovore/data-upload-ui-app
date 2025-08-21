import { Routes, Route } from "react-router-dom";
import ListTrips from "./components/ListTrip";

export default function TripManagemenat() {
  return (
    <Routes>
      <Route index element={<ListTrips />} />
    </Routes>
  );
}
