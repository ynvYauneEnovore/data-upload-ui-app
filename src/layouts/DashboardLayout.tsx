import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchModal from "../components/SearchModal";
import React, { useEffect, useMemo, useState } from "react";

export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem("sidebarCollapsed");
      return raw ? JSON.parse(raw) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const raw = localStorage.getItem("sidebarCollapsed");
        setSidebarCollapsed(raw ? JSON.parse(raw) : false);
      } catch {}
    };
    syncFromStorage();
    window.addEventListener("sidebar-toggle", syncFromStorage);
    return () => window.removeEventListener("sidebar-toggle", syncFromStorage);
  }, []);

  const contentPaddingClass = useMemo(
    () => (sidebarCollapsed ? "" : "lg:pl-72"),
    [sidebarCollapsed]
  );

  return (
    <>
      <Sidebar />
      <div
        className={`min-h-screen flex flex-col flex-1 transition-[padding] duration-300 ${contentPaddingClass}`}
      >
        <Header />
        <main className="flex-1 pt-6 transition-colors" role="main">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
