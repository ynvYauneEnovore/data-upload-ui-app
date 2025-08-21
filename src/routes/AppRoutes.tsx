import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "../auth/guards/PrivateRoute";
import LoginPage from "../auth/components/LoginForm";
import RegisterPage from "../auth/components/RegisterForm";
import Dashboard from "../modules/dashboard";
import ListUSer from "../modules/user";
import Customer from "../modules/customer";
import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ListoVehicle from "../modules/vehicle/components/ListVehicle";
import ListoRate from "../modules/rate/components/ListRate";
import TripManagemenat from "../modules/trip";
import Driver from "../modules/driver";
import CreateDriverPage from "../auth/components/RegisterDriverForm";
import Payment from "../modules/payment";

export default function AppRoutes() {
  return (
    <Routes>
      {/* públicas */}
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<CreateDriverPage />} />
      </Route>

      {/* protegidas */}
      <Route element={<DashboardLayout />}>
        <Route element={<PrivateRoute />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/users/*" element={<ListUSer />} />
          <Route path="/vehicles/*" element={<ListoVehicle />} />
          <Route path="/rates/*" element={<ListoRate />} />
          <Route path="/customers/*" element={<Customer />} />
          <Route path="/drivers/*" element={<Driver />} />
          <Route path="/payments/*" element={<Payment />} />
          {/* <Route path="/payments/*" element={<PaymentMod />} /> */}
          {/* <Route path="/vehicles/*" element={<VehicleMod />} /> */}
          {/* <Route path="/rates/*" element={<RateMod />} /> */}
          {/* <Route path="/customers/*" element={<CustomerMod />} /> */}
          {/* <Route path="/driver/*" element={<DriverMod />} /> */}
          {/* <Route path="/trips/*" element={<TripMod />} /> */}
          {/* <Route path="/customer/*" element={<CustomerMod />} /
        <Route path="/driver/*" element={<DriverMod />} />
         */}
          <Route path="/trips/*" element={<TripManagemenat />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
