"use client";

import React, { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glassmorphism border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 h-14 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/myMooment Name.png"
            alt="myMooment"
            className="h-7 sm:h-9 md:h-9 w-auto object-contain brightness-0"
          />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#categories"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            Categories
          </a>

          <a
            href="#how-it-works"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            How it Works
          </a>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <button className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-800 hover:text-zinc-900 transition-colors cursor-pointer">
            <span>Become a Partner</span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#e6f9f0] text-[#00a86b] border border-[#bbf7d0] tracking-wider uppercase leading-none">
              FREE
            </span>
          </button>
          <button className="px-5 py-2.5 rounded-full text-sm font-semibold bg-black text-white hover:bg-zinc-800 hover:shadow-lg transition-all cursor-pointer">
            Book Directly
          </button>
        </div>

        {/* Mobile Hamburger Button (Replaces Book Directly on Mobile) */}
        <div className="flex sm:hidden items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            className="w-10 h-10 flex flex-col items-center justify-center gap-[5px] p-2 rounded-xl text-zinc-800 hover:bg-zinc-100/80 transition-colors focus:outline-none cursor-pointer"
          >
            <span
              className={`w-5 h-[2px] bg-zinc-800 rounded-full transform transition-all duration-300 ease-in-out origin-center ${
                isOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`w-5 h-[2px] bg-zinc-800 rounded-full transition-all duration-200 ease-in-out ${
                isOpen ? "opacity-0 -translate-x-2" : "opacity-100"
              }`}
            />
            <span
              className={`w-5 h-[2px] bg-zinc-800 rounded-full transform transition-all duration-300 ease-in-out origin-center ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown with smooth height, opacity, and translate transitions */}
      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-xl shadow-xl ${
          isOpen
            ? "max-h-96 opacity-100 border-t border-zinc-100 py-6"
            : "max-h-0 opacity-0 border-t-0 py-0 pointer-events-none"
        }`}
      >
        <div className={`px-6 flex flex-col gap-4 transition-transform duration-300 ease-in-out ${isOpen ? "translate-y-0" : "-translate-y-2"}`}>
          <a
            href="#categories"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-zinc-800 hover:text-pink-600 transition-colors py-1"
          >
            Categories
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-zinc-800 hover:text-pink-600 transition-colors py-1"
          >
            How it Works
          </a>
          <div className="pt-2 border-t border-zinc-100 flex flex-col gap-3">
            <button className="w-full py-3 rounded-full border border-zinc-200 bg-white text-zinc-900 font-bold text-sm hover:bg-zinc-50 transition-all cursor-pointer flex items-center justify-center gap-2">
              <span>Become a Partner</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#e6f9f0] text-[#00a86b] border border-[#bbf7d0] tracking-wider uppercase leading-none">
                FREE
              </span>
            </button>
            <button className="w-full py-3 rounded-full bg-black text-white font-semibold text-sm hover:bg-zinc-800 transition-all cursor-pointer">
              Book Directly
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
