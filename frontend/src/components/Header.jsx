import { useState } from "react";
import {
  FiChevronDown,
  FiMenu,
  FiMoon,
  FiPhone,
  FiSearch,
  FiSun,
  FiUser,
  FiX,
} from "react-icons/fi";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services", hasDropdown: true },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Header = ({ isDark, setIsDark }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("surefix_theme", nextTheme ? "dark" : "light");
    setIsDark(nextTheme);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur transition-colors dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="flex items-center gap-2"
          aria-label="SureFix home"
        >
          <img
            src="/homelogo.webp"
            alt=""
            className="h-11 w-11 rounded-xl object-contain"
          />
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Sure<span className="text-blue-600">Fix</span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-1 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              {item.label}
              {item.hasDropdown && <FiChevronDown aria-hidden="true" />}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#search"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            aria-label="Search services"
          >
            <FiSearch className="h-5 w-5" />
          </a>
          <a
            href="/login"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FiUser className="h-5 w-5" />
            Log in
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-blue-600 dark:border-slate-700 dark:text-amber-300 dark:hover:bg-slate-800"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light theme" : "Dark theme"}
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href="/signup"
            className="rounded-full border border-blue-600 px-5 py-2.5 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
          >
            Sign Up
          </a>
          <a
            href="#book"
            className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <FiPhone className="h-4 w-4" />
            Book a Service
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isMenuOpen ? (
            <FiX className="h-6 w-6" />
          ) : (
            <FiMenu className="h-6 w-6" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-100 bg-white px-4 py-5 shadow-xl dark:border-slate-800 dark:bg-slate-950 lg:hidden"
        >
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
              >
                {item.label}
                {item.hasDropdown && <FiChevronDown aria-hidden="true" />}
              </a>
            ))}

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
              <a
                href="/login"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <FiUser />
                Log in
              </a>
              <a
                href="/signup"
                onClick={closeMenu}
                className="flex items-center justify-center rounded-full border border-blue-600 px-4 py-3 text-sm font-bold text-blue-600"
              >
                Sign Up
              </a>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {isDark ? <FiSun /> : <FiMoon />}
              {isDark ? "Light Theme" : "Dark Theme"}
            </button>
            <div className="mt-3">
              <a
                href="#book"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-bold text-white"
              >
                <FiPhone />
                Book Now
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;