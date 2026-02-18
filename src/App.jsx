import { memo, useState } from "react";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";


const App = () => {
  const [isOpen, setIsOpen] = useState(true);

  const [activePage, setActivePage] = useState("dashboard");

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-100 to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={isOpen} activePage={activePage} setActivePage={setActivePage} />

        {/* Right side layout */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Header */}
          <Header toggleSidebar={toggleSidebar} />

          {/* Main Conten t */}
          <main className="flex-1 p-6 overflow-auto">
                {activePage === "dashboard" && <Dashboard />}
                {activePage === "analytics" && <Analytics />}
          </main>
        </div>
      </div>
    </div>
  );
};

export default memo(App);
