const Footer = () => {
  return (
    <footer className="bg-white text-neutral-900 dark:bg-black dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Top */}
        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="text-lg font-medium tracking-tight text-neutral-900 dark:text-white">We Creatorz</p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-neutral-500 dark:text-slate-300">
              Thoughtful design and modern web experiences for brands that
              want to grow with intention.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-900 group dark:text-white"
            >
              Start a project
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Spacer */}
          <div className="hidden md:col-span-1 md:block" />

          {/* Nav */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-400">
              Menu
            </p>
            <ul className="mt-5 space-y-3 text-[15px] text-neutral-600">
              <li>
                <a href="#services" className="transition hover:text-neutral-900 dark:hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition hover:text-neutral-900">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-neutral-900">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-400">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-[15px] text-neutral-600">
              <li>
                <a
                  href="mailto:info@wecreatorz.com"
                  className="transition hover:text-neutral-900 dark:hover:text-white"
                >
                  info@wecreatorz.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="transition hover:text-neutral-900 dark:hover:text-white"
                >
                  +91 8807469642
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-4 text-[15px] text-neutral-600 dark:text-slate-300">
              <a href="" className="transition hover:text-neutral-900 dark:hover:text-white">
                Instagram
              </a>
              <a href="https://www.linkedin.com/in/kameshwar-t-147aab377/" target="_blank" className="transition hover:text-neutral-900 dark:hover:text-white">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-neutral-200 py-6 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>© 2026 We Creatorz. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-neutral-600">
              Privacy
            </a>
            <a href="#" className="transition hover:text-neutral-600">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;