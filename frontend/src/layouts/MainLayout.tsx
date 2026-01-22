import { Outlet } from "react-router";
import { Navbar } from "../components/common/Navbar";
import { TaskPanel } from "../components/tasks/TaskPanel";


export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[calc(100vh-10rem)] p-6 md:p-8">
          <Outlet />
        </div>
      </main>

      {/* Persistent Floating Panel */}
      <TaskPanel />
    </div>
  );
};
