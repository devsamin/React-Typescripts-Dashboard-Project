import { Search, Bell, Moon, Sun, Menu, ChevronDown } from "lucide-react";
import { useState } from "react";
export const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <nav className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg lg:hidden">
          <Menu size={20} className="text-gray-600" />
        </button>

        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search or type command..."
            className="pl-10 pr-12 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs bg-white border border-gray-200 rounded text-gray-500">
            ⌘s
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          {isDarkMode ? (
            <Sun size={20} className="text-gray-600" />
          ) : (
            <Moon size={20} className="text-gray-600" />
          )}
        </button>

        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <img
            src="https://i.ibb.co.com/F4qZNjZC/Whats-App-Image-2025-11-23-at-16-07-31-dc55e436.jpg"
            alt="User"
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="hidden md:flex items-center gap-1 cursor-pointer">
            <span className="text-sm font-medium text-gray-700">Samin</span>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>
      </div>
    </nav>
  );
};
