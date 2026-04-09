import { useState } from "react";
import { Search, X, ChevronDown, Mail } from "lucide-react";
import { navItems } from "../data/navData";
import { NavDropdown } from "./NavDropdown";

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 `h-16` flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between gap-4">
        {/* 1. Logo - Search khulne par mobile pe hide hoga */}
        <div
          className={`shrink-0 transition-all duration-500 ${searchOpen ? "max-md:w-0 max-md:opacity-0 mt-6" : "w-auto opacity-100"}`}
        >
          <a href="/">
            <img
              src="https://assets.aboutamazon.com/9b/fa/bfb699ff4a65bdaca0c8ad4f3edb/logo-1.svg"
              alt="Amazon"
              className="h-7 w-auto"
            />
          </a>
        </div>

        {/* 2. Middle Section: Navigation */}
        <nav
          className={`flex-1 items-center gap-1 transition-all duration-500 ${searchOpen ? "hidden" : "hidden lg:flex"}`}
        >
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="px-3 py-4 text-[15px] font-bold text-[#444] hover:text-orange-500 whitespace-nowrap transition-colors">
                {item.label}
                <ChevronDown size={14} className="inline ml-1" />
              </button>
              <NavDropdown
                label={item.label}
                links={item.links}
                isOpen={activeDropdown === item.label}
              />
            </div>
          ))}
        </nav>

        {/* 3. Search Bar - Jo expand hoga */}
        <div
          className={`flex items-center bg-gray-50 rounded-full px-4 py-2 transition-all duration-500 ease-in-out border border-transparent focus-within:border-orange-300
            ${searchOpen ? "flex-1 md:max-w-xl " : "w-10 md:w-40 cursor-pointer overflow-hidden"}
          `}
          onClick={() => !searchOpen && setSearchOpen(true)}
        >
          <Search size={18} className="text-gray-500 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchOpen(true)}
            placeholder={searchOpen ? "Search Stories..." : "Search"}
            className={`bg-transparent border-none outline-none ml-2 text-sm font-medium w-full transition-opacity duration-300
              ${searchOpen ? "opacity-100" : "opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto"}
            `}
          />
          {searchOpen && (
            <button
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
            >
              <X size={16} className="text-gray-400 hover:text-black" />
            </button>
          )}
        </div>

        {/* 4. Right Controls - Search khulne par hide honge space ke liye */}
        <div
          className={`flex items-center gap-6 shrink-0 transition-all duration-300 ${searchOpen ? "max-lg:hidden" : "flex"}`}
        >
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-orange-500"
          >
            <Mail size={18} /> Subscribe
          </a>
          <button className="hidden md:flex items-center gap-1 text-sm font-bold text-gray-700">
            <img
              src="https://flagcdn.com/w20/in.png"
              alt="IN"
              className="w-5 rounded-sm"
            />{" "}
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
