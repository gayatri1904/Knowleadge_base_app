import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";

const Header = () => {
  return (
    <header className="h-14 bg-[#1E1B4B] flex items-center px-4 gap-4 shrink-0 z-10">
      {/* Logo + Brand */}
      <div className="flex items-center gap-2 min-w-[180px]">
        <div className="w-8 h-8 rounded-lg bg-[#4F46E5] flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="text-white font-semibold text-base">Worcspace</span>
      </div>

      {/* Workspace Selector */}
      <button className="flex items-center gap-1.5 bg-[#2D2A6E] text-white text-sm px-3 py-1.5 rounded-md hover:bg-[#3D3A7E] transition-colors">
        <span>Worcspace 1</span>
        <ChevronDown size={14} />
      </button>

      {/* Search Bar */}
      <div className="flex-1 max-w-xl mx-auto">
        <div className="flex items-center gap-2 bg-[#2D2A6E] rounded-lg px-3 py-2">
          <Search size={15} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-white text-sm placeholder-gray-400 outline-none flex-1"
          />
          <span className="text-gray-400 text-xs border border-gray-600 rounded px-1.5 py-0.5">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3 ml-auto">
        <button className="text-gray-300 hover:text-white transition-colors">
          <Bell size={18} />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#4F46E5] flex items-center justify-center text-white text-xs font-semibold">
          GK
        </div>
      </div>
    </header>
  );
};

export default Header;
