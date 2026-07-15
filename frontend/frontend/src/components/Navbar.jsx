import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { label: "Properties", path: "/properties" },
  { label: "About", path: "/about" },
  { label: "Agents", path: "/agents" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [sideOpen, setSideOpen] = useState(false);
  const { darkMode, setDarkMode } = useTheme();
  const { pathname } = useLocation();

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white/95 dark:bg-[#0d141d]/95 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-yellow-900/30">
        <nav className="flex justify-between items-center px-8 h-20 max-w-[1440px] mx-auto">
          <Link to="/" className="font-playfair text-2xl font-bold text-gray-900 dark:text-[#f2ca50]">
            EliteDhaka Properties
          </Link>

          <div className="hidden md:flex gap-8 items-center text-sm font-semibold tracking-wide">
            {navLinks.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className={`transition-colors duration-300 ${
                  pathname === path
                    ? "text-gray-900 dark:text-[#f2ca50] border-b-2 border-gray-900 dark:border-[#f2ca50] pb-1"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-[#f2ca50]"
                }`}
              >
                {label}
              </Link>
            ))}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              <span className="material-symbols-outlined text-lg text-gray-700 dark:text-gray-300">
                {darkMode ? "light_mode" : "dark_mode"}
              </span>
            </button>

            <Link
              to="/contact"
              className="ml-2 px-6 py-2.5 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] text-sm font-semibold rounded-lg hover:opacity-90 transition-all active:scale-95"
            >
              Request a Callback
            </Link>
          </div>

          <button
            className="md:hidden text-gray-900 dark:text-[#f2ca50]"
            onClick={() => setSideOpen(true)}
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </nav>
      </header>

      {/* Mobile Side Nav */}
      <div
        className={`fixed inset-0 z-[60] bg-white dark:bg-[#0d141d] transition-transform duration-500 ease-in-out flex flex-col p-6 md:hidden ${
          sideOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-gray-900 dark:text-[#f2ca50]">EliteDhaka</h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Luxury Real Estate</p>
          </div>
          <button onClick={() => setSideOpen(false)} aria-label="Close menu">
            <span className="material-symbols-outlined text-gray-700 dark:text-gray-300 text-3xl">close</span>
          </button>
        </div>

        <nav className="flex flex-col gap-4 mb-auto">
          <Link
            to="/"
            onClick={() => setSideOpen(false)}
            className={`flex items-center gap-4 p-4 rounded-xl text-lg font-semibold ${
              pathname === "/"
                ? "text-gray-900 dark:text-[#f2ca50] bg-yellow-50 dark:bg-yellow-900/20"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            <span className="material-symbols-outlined">home</span> Home
          </Link>
          {navLinks.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setSideOpen(false)}
              className={`flex items-center gap-4 p-4 rounded-xl text-lg font-semibold ${
                pathname === path
                  ? "text-gray-900 dark:text-[#f2ca50] bg-yellow-50 dark:bg-yellow-900/20"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              <span className="material-symbols-outlined">
                {label === "Properties" ? "apartment" : label === "About" ? "info" : label === "Agents" ? "people" : "mail"}
              </span>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => { setDarkMode(!darkMode); setSideOpen(false); }}
            className="flex-1 py-3 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300"
          >
            <span className="material-symbols-outlined text-base">{darkMode ? "light_mode" : "dark_mode"}</span>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <Link
            to="/contact"
            onClick={() => setSideOpen(false)}
            className="flex-1 py-3 bg-gray-900 dark:bg-[#f2ca50] text-white dark:text-[#3c2f00] rounded-xl text-sm font-semibold text-center"
          >
            Request Callback
          </Link>
        </div>
      </div>
    </>
  );
}
