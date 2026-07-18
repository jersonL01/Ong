import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { PawPrint, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Historias", href: "/historias" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Contacto", href: "/contacto" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-green-200/20 bg-green-900/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <Link to="/" className="group flex flex-col leading-none">
          <div className="flex items-center gap-2">
            <PawPrint
              size={30}
              className="text-orange-400 transition duration-300 group-hover:rotate-12"
            />

            <span className="text-3xl font-extrabold tracking-wide text-white">
              Yo Hablo
            </span>

            <span className="text-3xl font-extrabold tracking-wide text-orange-400">
              Por Ellos
            </span>
          </div>

          <span className="ml-10 mt-1 text-xs uppercase tracking-[0.35em] text-green-200">
            Fundación de Rescate Animal
          </span>
        </Link>

        {/* Menú Desktop */}
        <ul className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  `rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 text-white shadow-lg"
                      : "text-green-100 hover:bg-white hover:text-green-900"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Botón Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-green-300/30 p-3 text-white transition hover:bg-white hover:text-green-900 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Menú Mobile */}
      {isOpen && (
        <div className="border-t border-green-300/20 bg-green-900 px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "border border-green-300/20 text-green-100 hover:bg-white hover:text-green-900"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;