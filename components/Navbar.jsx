"use client";

import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <a href="#hero" className="text-2xl font-bold tracking-tight text-indigo-600">
          We Creatorz
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col gap-1 rounded-full border border-slate-200 bg-slate-50 p-2 md:hidden"
          aria-label="Toggle navigation"
        >
          <span className="h-0.5 w-5 bg-slate-700" />
          <span className="h-0.5 w-5 bg-slate-700" />
          <span className="h-0.5 w-5 bg-slate-700" />
        </button>

        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-2 md:flex">
          <a
            href="#hero"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-600 hover:text-white"
          >
            Home
          </a>
          <a
            href="#services"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-600 hover:text-white"
          >
            Services
          </a>
          <a
            href="#portfolio"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-600 hover:text-white"
          >
            Portfolio
          </a>
          <a
            href="#contact"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-600 hover:text-white"
          >
            Contact
          </a>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            <a href="#hero" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Home
            </a>
            <a href="#services" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Services
            </a>
            <a href="#portfolio" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Portfolio
            </a>
            <a href="#contact" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;