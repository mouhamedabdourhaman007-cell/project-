import { useState } from "react";
import { navLinks } from "../data/siteData";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-200 fixed top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-xl font-bold text-indigo-600">
          TechSPA
        </h1>

        <ul className="hidden md:flex gap-8 text-sm text-gray-600">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="hover:text-gray-900 transition"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <button className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-100 transition">
            Sign In
          </button>

          <button className="px-5 py-2 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>

<button
  className="md:hidden relative w-8 h-8 flex items-center justify-center"
  onClick={() => setIsOpen(!isOpen)}
>
  <span
    className={`absolute h-0.5 w-6 bg-gray-800 transition-all duration-300 
      ${isOpen ? "rotate-45" : "-translate-y-2"}`}
  ></span>

  <span
    className={`absolute h-0.5 w-6 bg-gray-800 transition-all duration-300 
      ${isOpen ? "opacity-0" : ""}`}
  ></span>

  <span
    className={`absolute h-0.5 w-6 bg-gray-800 transition-all duration-300 
      ${isOpen ? "-rotate-45" : "translate-y-2"}`}
  ></span>
</button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-6 space-y-4">

          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 hover:text-gray-900 transition"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-4 space-y-3">
            <button className="w-full px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
              Sign In
            </button>

            <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
              Get Started
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}

export default Navbar;