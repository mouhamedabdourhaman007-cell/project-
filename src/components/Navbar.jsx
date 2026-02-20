import { navLinks } from "../data/siteData";

function Navbar() {
  return (
    <nav className="fixed w-full backdrop-blur-md bg-white/80 border-b border-gray-200">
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

      </div>
    </nav>
  );
}

export default Navbar;