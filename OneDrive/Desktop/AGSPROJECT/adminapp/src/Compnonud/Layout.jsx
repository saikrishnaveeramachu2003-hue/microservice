import Navbar from "./Compnonud/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      {/* Top Header */}
      <div className="fixed top-0 left-0 right-0 z-50 w-full bg-white py-3 shadow-lg border-b border-gray-200 ps-[20px] h-[120px] flex items-center">
        <h1 className="text-2xl font-bold text-blue-900">
          Admin Dashboard
        </h1>
      </div>

      {/* Page Layout */}
      <div className="flex min-h-screen mt-[120px]">
        {/* Sidebar fixed width space */}
        <div className="w-64 shrink-0">
          <Navbar />
        </div>

        {/* Main Content */}
        <main className="flex-grow p-6 bg-gray-50 ml-64">
          <Outlet />
        </main>
      </div>
    </>
  );
}