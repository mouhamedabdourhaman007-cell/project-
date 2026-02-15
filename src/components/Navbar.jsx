import { navLinks } from "../data/siteData"

function Navbar() {
  return (
    <nav className="fixed w-full bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold">Tech SPA</h1>

      <ul className="flex gap-6">
        {navLinks.map(link => (
          <li key={link.id}>
            <a href={`#${link.id}`} className="hover:text-gray-400">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar