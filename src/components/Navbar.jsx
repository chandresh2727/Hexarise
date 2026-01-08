import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <nav className="bg-gray-900 dark:bg-gray-950 text-white px-10 py-4 flex items-center justify-between shadow-md">
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-wide">
        <span className="text-cyan-400">Hex</span>
        <span className="text-indigo-500">arise</span>
      </h1>

      {/* Links */}
      <div className="space-x-8 text-sm font-medium hidden md:block">
        <Link className="hover:text-cyan-400 transition" to="/">Home</Link>
        <Link className="hover:text-cyan-400 transition" to="/about">About</Link>
        <Link className="hover:text-cyan-400 transition" to="/services">Services</Link>
        <Link className="hover:text-cyan-400 transition" to="/technologies">Technologies</Link>
        <Link className="hover:text-cyan-400 transition" to="/contact">Contact</Link>
      </div>

      {/* Toggle */}
      <button
        onClick={() => setDark(prev => !prev)}
        className="bg-gray-700 dark:bg-gray-800 px-3 py-1 rounded text-sm transition"
      >
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default Navbar;
