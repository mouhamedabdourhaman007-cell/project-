import { navLinks } from "../data/siteData"

function Navbar() {
  return (
    <nav className="fixed w-full backdrop-blur-md bg-black/5 border-b border-white/10 z-50">
      <h1 className="font-semibold text-lg tracking-wide text-indigo-500">Tech SPA</h1>

      <ul className="hidden md:flex gap-8 text-sm text-gray-300">
        {navLinks.map(link => (
          <li key={link.id}>
            <a href={`#${link.id}`} className="text-gray-400 hover:text-white transition">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar