"use client";

import { useEffect, useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-black/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <a href="#hero" className="text-2xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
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

        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-2 md:flex dark:border-slate-800 dark:bg-slate-900/80">
          <a
            href="#"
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
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 transition hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>


      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-2">
            <a href="#hero" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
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
             <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100" >  {theme === "light" ? "Dark" : "Light"}</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;