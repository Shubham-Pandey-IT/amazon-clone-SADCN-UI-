import React from 'react';

export function NavDropdown({ label, links, isOpen }) {
  return (
    <div 
      className={`
        absolute top-full mt-1 bg-white border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-xl min-w-65 py-6 px-6 z-50
        transition-all duration-300 ease-out origin-top
        ${isOpen 
          ? "opacity-100 pointer-events-auto" 
          : "opacity-0 pointer-events-none"}
      `}
    >
      <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.2em] mb-4 border-b border-gray-50 pb-2">
        {label}
      </p>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[14px] font-medium text-gray-700 hover:text-orange-500 hover:translate-x-1 transition-all duration-200 block"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}