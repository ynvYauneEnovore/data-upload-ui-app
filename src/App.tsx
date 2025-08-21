import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./auth/context/AuthProvider";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";
import KTComponent from "./metronic/core";
import KTLayout from "./metronic/app/layouts/demo1";
import { useEffect } from "react";

export default function App() {
  // useEffect(() => {
  //   KTComponent.init();
  //   KTLayout.init();
  // }, []);

  return (
    <BrowserRouter>
      <Toaster position="top-right" reverseOrder={false} />
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
