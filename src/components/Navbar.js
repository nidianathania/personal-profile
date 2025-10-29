import React, { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full h-[88px] border border-[#E5E7EB] shadow-[0_1px_2px_0_#0000000D] flex items-center justify-between px-6 md:px-16 bg-white relative">
      
      {/* Logo */}
      <h1 className="text-black text-[24px] font-bold tracking-tight font-[Poppins]">
        MyProfile
      </h1>

      {/* Menu Desktop */}
      <ul className="hidden md:flex gap-8 font-[Poppins] text-[16px] font-semibold leading-[16px] text-black">
        <li className="cursor-pointer hover:text-[#7755FF] transition">About</li>
        <li className="cursor-pointer hover:text-[#7755FF] transition">Skills</li>
        <li className="cursor-pointer hover:text-[#7755FF] transition">Portfolio</li>
        <li className="cursor-pointer hover:text-[#7755FF] transition">Contact</li>
      </ul>

      {/* Button Desktop */}
      <button className="hidden md:block bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition">
        Hire Me
      </button>

      {/* Hamburger Mobile */}
      <div
        className="md:hidden flex flex-col gap-1 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`block h-1 w-6 bg-black transition-transform ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block h-1 w-6 bg-black transition-opacity ${isOpen ? "opacity-0" : ""}`} />
        <span className={`block h-1 w-6 bg-black transition-transform ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="absolute top-[88px] left-0 w-full bg-white border-t border-gray-200 flex flex-col items-center gap-6 py-6 md:hidden z-50">
          <li className="cursor-pointer hover:text-[#7755FF] transition">About</li>
          <li className="cursor-pointer hover:text-[#7755FF] transition">Skills</li>
          <li className="cursor-pointer hover:text-[#7755FF] transition">Portfolio</li>
          <li className="cursor-pointer hover:text-[#7755FF] transition">Contact</li>
          <li>
            <button className="bg-gradient-to-r from-[#7755FF] to-[#FF54B0] text-white px-6 py-2 rounded-lg shadow-md hover:opacity-90 transition">
              Hire Me
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}
