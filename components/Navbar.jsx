const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-5 shadow-md bg-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-indigo-600">
        We Creatorz
      </h1>

      <div className="flex gap-8 font-medium">
        <a href="#hero" className="hover:text-indigo-600">Home</a>
        <a href="#services" className="hover:text-indigo-600">Services</a>
        <a href="#portfolio" className="hover:text-indigo-600">Portfolio</a>
        <a href="#contact" className="hover:text-indigo-600">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;