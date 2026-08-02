const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#hero" className="text-2xl font-bold tracking-tight text-indigo-600">
          We Creatorz
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-2 md:flex">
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
        </div>
      </div>
    </nav>
  );
};

export default Navbar;