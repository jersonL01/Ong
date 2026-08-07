import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Historias", href: "/historias" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#064b29] text-white">

      {/* Decoración */}
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-green-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-orange-400/10 blur-[100px]" />

      {/* Línea superior */}
      <div className="h-[3px] bg-gradient-to-r from-green-400 via-orange-500 to-green-400" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* =============================
            CTA
        ============================== */}
        <div className="py-10">
          <div className="flex flex-col gap-6 rounded-[28px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 shadow-lg">
                <Heart size={22} />
              </div>

              <div>
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-green-200/70">
                  Tú también puedes ayudar
                </span>

                <h2 className="mt-1 text-xl font-black sm:text-2xl">
                  Cada pequeño aporte puede cambiar una vida.
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-green-100/60">
                  Tu apoyo nos permite continuar rescatando, cuidando y
                  encontrando hogares para animales que lo necesitan.
                </p>
              </div>

            </div>

            <a
              href="/#donaciones"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
            >
              Quiero ayudar

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

          </div>
        </div>

        {/* Línea */}
        <div className="border-t border-white/10" />

        {/* =============================
            CONTENIDO FOOTER
        ============================== */}
        <div className="grid gap-12 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-16">

          {/* MARCA */}
          <div>

            <Link
              to="/"
              className="inline-flex items-center"
            >
              <img
                src="/logo-ong.png"
                alt="Yo Hablo Por Ellos"
                className="h-24 w-24 rounded-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-green-100/65">
              Fundación dedicada al rescate, protección y búsqueda de
              hogares responsables para perros y gatos que necesitan
              una segunda oportunidad.
            </p>

            {/* Email */}
            <a
              href="mailto:yohabloporellosong@gmail.com"
              className="group mt-6 flex w-fit items-center gap-3 text-sm text-green-100/65 transition hover:text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition group-hover:bg-orange-500">
                <Mail size={15} />
              </span>

              yohabloporellosong@gmail.com
            </a>

          </div>

          {/* NAVEGACIÓN */}
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-green-300/50">
              Navegación
            </span>

            <h3 className="mt-2 text-lg font-black">
              Explora
            </h3>

            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-green-100/60 transition hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 opacity-0 transition group-hover:opacity-100" />

                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMUNIDAD */}
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-green-300/50">
              Comunidad
            </span>

            <h3 className="mt-2 text-lg font-black">
              Síguenos
            </h3>

            <p className="mt-4 max-w-xs text-sm leading-6 text-green-100/60">
              Conoce nuestros rescates, casos urgentes e historias de
              animales que encontraron una nueva familia.
            </p>

            {/* Redes */}
            <div className="mt-6 flex gap-3">

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1FukSLhigP/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Yo Hablo Por Ellos"
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-600"
              >
                <FaFacebookF
                  size={17}
                  className="transition group-hover:scale-110"
                />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/yohabloporellosong?igsh=MWE1NDJ0ejhyazZqdA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Yo Hablo Por Ellos"
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-500"
              >
                <FaInstagram
                  size={19}
                  className="transition group-hover:scale-110"
                />
              </a>

            </div>

            {/* Ubicación */}
            <div className="mt-6 flex items-center gap-2 text-xs text-green-100/40">
              <MapPin size={13} />
              Chile
            </div>

          </div>
        </div>

        {/* =============================
            FOOTER INFERIOR
        ============================== */}
        <div className="border-t border-white/10">

          <div className="flex flex-col gap-4 py-6 text-center md:flex-row md:items-center md:justify-between md:text-left">

            <p className="text-xs text-green-100/45">
              © {currentYear}{" "}
              <span className="font-semibold text-green-100/70">
                Yo Hablo Por Ellos
              </span>
              . Todos los derechos reservados.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">

              <Link
                to="/politica-privacidad"
                className="text-xs text-green-100/45 transition hover:text-white"
              >
                Política de privacidad
              </Link>

              <span className="h-1 w-1 rounded-full bg-orange-400/70" />

              <Link
                to="/terminos"
                className="text-xs text-green-100/45 transition hover:text-white"
              >
                Términos y condiciones
              </Link>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;