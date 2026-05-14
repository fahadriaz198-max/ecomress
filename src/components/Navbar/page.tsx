import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check initial preference from localStorage or system preference
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [authUser, setAuthUser] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("authUser");
      if (user) setAuthUser(JSON.parse(user));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authUser");
    setAuthUser(null);
    window.location.href = "/login";
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-[5%] py-5 bg-white dark:bg-[#1a1a1a] border-b border-[#f0f0f0] dark:border-[#333] font-[Outfit,sans-serif] transition-colors duration-300">
      {/* Brand Logo */}
      <Link
        to="/"
        className="font-['Playfair_Display',serif] text-3xl font-semibold text-[#d4af37] no-underline tracking-wide"
      >
        Aura Bags
      </Link>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="bg-transparent border-none text-2xl text-[#222] dark:text-white cursor-pointer p-0 flex items-center transition-colors duration-300"
          aria-label="Toggle theme"
        >
          {isDarkMode ? "☀️" : "🌙"}
        </button>

        {/* Mobile Toggle */}
        <button
          className="md:hidden bg-transparent border-none text-2xl text-[#222] dark:text-white cursor-pointer p-0 flex items-center transition-colors duration-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Nav Links */}
      <ul
        className={`
          md:flex md:items-center md:gap-8 md:static md:flex-row md:w-auto md:bg-transparent md:border-none md:p-0 md:shadow-none
          ${menuOpen ? "flex" : "hidden"}
          flex-col absolute top-full left-0 w-full bg-white dark:bg-[#1a1a1a] border-b border-[#f0f0f0] dark:border-[#333] py-5 gap-0 list-none m-0 p-0 shadow-sm transition-colors duration-300
        `}
      >
        {[
          { to: "/", label: "Home" },
          { to: "/shop", label: "Shop" },
          { to: "/cart", label: "Cart" },
          ...(!authUser
            ? [
                { to: "/login", label: "Login" },
                { to: "/register", label: "Register" },
              ]
            : []),
          { to: "/dashboard", label: "Dashboard" },
          { to: "/profile", label: "Profile" },
          { to: "/reviews", label: "Reviews" },
          { to: "/about", label: "About" },
          { to: "/contact", label: "Contact" },
        ].map(({ to, label }) => (
          <li key={label} className="text-center md:text-left">
            <Link
              to={to}
              onClick={() => setMenuOpen(false)}
              className="no-underline text-[#222] dark:text-gray-200 hover:text-[#d4af37] dark:hover:text-[#d4af37] transition-colors duration-300 font-normal block py-2 md:py-0 px-4 md:px-0"
            >
              {label}
            </Link>
          </li>
        ))}
        {authUser && (
          <li className="text-center md:text-left">
            <button
              onClick={handleLogout}
              className="bg-transparent border-none text-[#ff4757] hover:text-red-700 font-semibold cursor-pointer py-2 md:py-0 px-4 md:px-0 transition-colors duration-300"
            >
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
