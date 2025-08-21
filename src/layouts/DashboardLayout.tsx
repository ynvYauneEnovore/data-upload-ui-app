import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchModal from "../components/SearchModal";
import KTComponent from "../metronic/core";
import KTLayout from "../metronic/app/layouts/demo1";

export default function DashboardLayout() {
  return (
    <div className="antialiased flex h-full demo1 sidebar-fixed header-fixed bg-[#fefefe] dark:bg-coal-500">
      <Sidebar />
      <div className="wrapper flex grow flex-col">
        <Header />
        <main className="grow content pt-5" id="content" role="content">
          <div className="container-fixed" id="content_container">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
      <SearchModal />
    </div>
  );
}
