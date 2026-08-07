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
    <header
      className="
        sticky top-0 z-50
        border-b border-white/10
        bg-[#07572f]/95
        shadow-[0_10px_35px_rgba(0,0,0,0.15)]
        backdrop-blur-xl
      "
    >
      {/* Línea decorativa */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-orange-500/70 to-transparent" />

      <nav className="relative mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* =====================================================
            LOGO
        ===================================================== */}
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          {/* Ícono */}
          <div
            className="
              flex h-11 w-11 items-center justify-center
              rounded-2xl
              bg-orange-500
              shadow-[0_8px_20px_rgba(249,115,22,0.28)]
              transition-all duration-300
              group-hover:-translate-y-0.5
              group-hover:rotate-[-4deg]
              group-hover:shadow-[0_10px_25px_rgba(249,115,22,0.4)]
            "
          >
            <PawPrint
              size={23}
              strokeWidth={2.3}
              className="text-white"
            />
          </div>

          {/* Texto */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[20px] font-black tracking-tight text-white sm:text-[22px]">
                Yo Hablo
              </span>

              <span className="text-[20px] font-black tracking-tight text-orange-400 sm:text-[22px]">
                Por Ellos
              </span>
            </div>

            <span className="mt-[2px] text-[8px] font-semibold uppercase tracking-[0.3em] text-green-100/70 sm:text-[9px]">
              Fundación de Rescate Animal
            </span>
          </div>
        </Link>

        {/* =====================================================
            MENÚ DESKTOP
        ===================================================== */}
        <div
          className="
            hidden items-center gap-1
            rounded-full
            border border-white/10
            bg-black/10
            p-1.5
            shadow-inner
            backdrop-blur-sm
            md:flex
          "
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                `
                relative rounded-full
                px-5 py-2.5
                text-[12px] font-bold
                uppercase tracking-[0.16em]
                transition-all duration-300
                ${
                  isActive
                    ? "bg-white text-[#07572f] shadow-md"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }
                `
              }
            >
              {({ isActive }) => (
                <div className="flex items-center gap-2">
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  )}

                  <span>{link.name}</span>
                </div>
              )}
            </NavLink>
          ))}
        </div>

        {/* =====================================================
            BOTÓN MOBILE
        ===================================================== */}
        <button
          type="button"
          aria-label="Abrir menú"
          onClick={() => setIsOpen(!isOpen)}
          className="
            flex h-11 w-11 items-center justify-center
            rounded-xl
            border border-white/15
            bg-white/10
            text-white
            transition-all duration-300
            hover:bg-orange-500
            md:hidden
          "
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* =====================================================
          MENÚ MOBILE
      ===================================================== */}
      <div
        className={`
          overflow-hidden
          border-t border-white/10
          bg-[#064b29]
          transition-all duration-500 ease-in-out
          md:hidden
          ${
            isOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 border-transparent opacity-0"
          }
        `}
      >
        <div className="mx-auto max-w-7xl px-5 py-5">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `
                  flex items-center justify-between
                  rounded-xl
                  px-5 py-4
                  text-sm font-bold
                  uppercase tracking-[0.16em]
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-white text-[#07572f] shadow-md"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }
                  `
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>

                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Texto inferior mobile */}
          <div className="mt-5 border-t border-white/10 pt-4 text-center">
            <p className="text-xs text-green-100/60">
              Una segunda oportunidad también cambia una vida.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;