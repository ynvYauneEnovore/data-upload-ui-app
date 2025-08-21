import { Routes, Route } from "react-router-dom";
import PaymentsList from "./components/ListPayment";

export default function Payment() {
  return (
    <Routes>
      <Route index element={<PaymentsList />} />
    </Routes>
  );
}
