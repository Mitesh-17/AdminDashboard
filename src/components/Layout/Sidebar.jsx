import { memo } from "react";
import {
    Zap,
    LayoutDashboard,
    Users,
    BriefcaseBusiness,
    Package,
    Package2,
    MessageSquare,
    Calendar,
    FileText,
    Settings,
    UserCircle2,
    ChartColumnIncreasing,
} from "lucide-react";

const Sidebar = ({ isOpen, activePage, setActivePage }) => {

    const menuItems = [
        { name: "Analytics", key: "analytics", icon: ChartColumnIncreasing },
        { name: "Users", key: "users", icon: Users },
        { name: "E-Commerce", key: "ecommerce", icon: BriefcaseBusiness },
        { name: "Inventory", key: "inventory", icon: Package },
        { name: "Transactions", key: "transactions", icon: Package2 },
        { name: "Messages", key: "messages", icon: MessageSquare },
        { name: "Calendar", key: "calendar", icon: Calendar },
        { name: "Reports", key: "reports", icon: FileText },
        { name: "Settings", key: "settings", icon: Settings },
    ];

    return (
        <div className={`flex flex-col h-screen bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 transition-all duration-400 ease-in-out z-10
        ${isOpen ? "w-64 lg:w-72" : "w-0 overflow-hidden"}
      `}
        >
            {/* Logo Section */}
            <div className={`p-6 border-b border-slate-200/50 dark:border-slate-700/50 ${!isOpen && "hidden"}`}>
                <div className="flex items-center gap-3">
                    <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 rounded-lg">
                        <Zap size={22} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 dark:text-white">Nexus</h1>
                        <p className="text-sm text-gray-500">Admin Panel</p>
                    </div>
                </div>
            </div>

            {/* Dashboard Highlight */}
            {isOpen && (
                <div className="m-5 hover:cursor-pointer " onClick={() => setActivePage("dashboard")}>
                    <div className="flex items-center justify-between bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-3 rounded-xl">
                        <div className="flex items-center gap-3">
                            <LayoutDashboard size={20} />
                            <span className="font-semibold">Dashboard</span>
                        </div>
                        <span className="bg-red-500 text-xs font-bold px-2 py-1 mr-10 rounded-full">New</span>
                    </div>
                </div>
            )}

            {/* Menu Items */}
            <ul className="flex-1 px-4 space-y-4">
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <li
                            key={index}
                            onClick={() => setActivePage(item.key)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition
                            ${activePage === item.key
                                    ? "bg-blue-100 dark:bg-slate-800 text-blue-600 dark:text-white"
                                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                }`}
                        >
                            <Icon size={18} />
                            {isOpen && <span className="text-sm font-medium">{item.name}</span>}
                        </li>

                    );
                })}
            </ul>

            {/* User Profile Section */}
            {isOpen && (
                <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
                    <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 px-2 py-2 rounded-lg transition">
                        <UserCircle2 size={34} className="text-slate-600 dark:text-slate-300" />
                        <div className="flex flex-col leading-tight">
                            <span className="text-sm font-semibold text-slate-800 dark:text-white">Alex Johnson</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">Administrator</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(Sidebar);
