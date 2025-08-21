import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchModal from "../components/SearchModal";

export default function DashboardLayout() {
  return (
    <div className="antialiased flex min-h-screen w-full bg-neutral-50 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <Sidebar />
      <div className="flex flex-col flex-1 lg:pl-72 transition-[padding] duration-300">
        <Header />
        <main className="flex-1 pt-6" role="main">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
      <SearchModal />
    </div>
  );
}
