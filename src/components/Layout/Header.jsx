import { memo } from "react";
import {
    Bell,
    Menu,
    Moon,
    Settings,
    Search,
    UserCircle2,
    ChevronDown
} from "lucide-react";

const Header = ({ toggleSidebar }) => {

    return (
        <header className="sticky top-0 z-50 w-full h-[100px] backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-700/50">

            <div className="flex items-center justify-between h-full px-4 sm:px-6 lg:px-8">

                {/* LEFT SECTION */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        <Menu size={20} />
                    </button>


                    <div className="hidden sm:block">
                        <h1 className="text-sm md:text-xl font-bold text-slate-800 dark:text-white">
                            Dashboard
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Welcome back, Alex! Here's what's happening today.
                        </p>
                    </div>
                </div>

                {/* CENTER SECTION */}
                <div className="hidden md:flex flex-1 justify-center px-6">
                    <div className="relative w-full max-w-md">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="w-full pl-10 pr-4 py-2  h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm  focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                        />
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="flex items-center gap-2 sm:gap-4">

                    {/* New Button */}
                    <button className="hidden sm:block px-3 py-2 text-sm rounded-xl font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-indigo-700 text-white transition">
                        + <span className="ml-2">New</span>
                    </button>

                    {/* Icons */}
                    <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                        <Moon size={20} />
                    </button>

                    <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                        <Bell size={20} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    <button className="hidden sm:flex p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                        <Settings size={20} />
                    </button>

                    {/* Profile Section */}
                    <div className="flex items-center border-l border-slate-300 gap-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800  px-2 py-1 rounded-lg transition">

                        {/* Avatar */}
                        <UserCircle2
                            size={34}
                            className="text-slate-600 dark:text-slate-300"
                        />

                        {/* Name + Role */}
                        <div className="hidden sm:flex flex-col leading-tight">
                            <div className="flex items-center gap-1">
                                <span className="text-sm font-semibold text-slate-800 dark:text-white">
                                    Alex Johnson
                                </span>
                                <ChevronDown size={18} className="text-slate-500 mt-5 ml-2" />
                            </div>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                Administrator
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    );
};

export default memo(Header);