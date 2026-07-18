import React from "react";
import { HeartHandshake } from "lucide-react";

/**
 * Contact.tsx
 *
 * Página de contacto para "Yo Hablo Por Ellos"
 *
 * Correcciones aplicadas:
 * - Los iconos SVG locales se definen fuera del JSX (evita errores de "Cannot find name")
 * - Eliminado código/comentarios mal ubicados dentro del JSX
 * - Mantiene el diseño en Tailwind y la estructura solicitada
 *
 * Nota: si prefieres usar los iconos de `lucide-react` directamente, instala el paquete
 * y reemplaza los iconos locales por los imports correspondientes.
 */

/* Iconos locales (SVG) — definidos aquí para evitar problemas de import */
const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8" />
    <circle cx="17.5" cy="6.5" r="0.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z" />
  </svg>
);



/* Componente Contact corregido */
const Contact: React.FC = () => {
  return (
    <main className="bg-green-50 min-h-screen">
      {/* Hero */}
      <section className="mt-10 bg-gradient-to-br from-green-900 via-green-800 to-green-700 py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-400 px-5 py-2 font-semibold text-white">
            <HeartHandshake size={18} />
            Contáctanos
          </span>

          <h1 className="mt-8 text-5xl font-black text-white">Estamos aquí para ayudar</h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-green-100">
            ¿Encontraste un animal abandonado? ¿Quieres adoptar, ser voluntario o colaborar con nuestra fundación?
            Escríbenos y responderemos lo antes posible.
          </p>
        </div>
      </section>
      {/* Redes Sociales */}
      <section className="bg-gradient-to-b from-green-50 to-white py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
              Conecta con Nosotros
            </span>

            <h2 className="mt-5 text-5xl font-bold text-green-900">
              Síguenos en nuestras redes
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
              Compartimos rescates, historias de adopción, campañas solidarias y
              noticias para que formes parte de esta hermosa comunidad.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1FukSLhigP/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-green-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex justify-center">
                <div className="rounded-full bg-blue-100 p-5 transition group-hover:scale-110">
                  <FacebookIcon className="h-10 w-10 text-blue-600" />
                </div>
              </div>

              <h3 className="mt-6 text-center text-2xl font-bold text-green-900">
                Facebook
              </h3>

              <p className="mt-4 text-center leading-7 text-gray-600">
                Envianos un mensaje.
              </p>

              <div className="mt-8 text-center font-semibold text-green-700">
                facebook.com/Yo Hablo Por Ellos 
              </div>
            </a>

            {/* Instagram Fundación */}
            <a
              href="https://www.instagram.com/yohabloporellosong?igsh=MWE1NDJ0ejhyazZqdA=="
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-orange-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex justify-center">
                <div className="rounded-full bg-orange-100 p-5 transition group-hover:scale-110">
                  <InstagramIcon className="h-10 w-10 text-orange-500" />
                </div>
              </div>

              <h3 className="mt-6 text-center text-2xl font-bold text-green-900">
                Instagram Rescates
              </h3>

              <p className="mt-4 text-center leading-7 text-gray-600">
                Envianos un mensaje.
              </p>

              <div className="mt-8 text-center font-semibold text-orange-500">
                @yohabloporellosong
              </div>
            </a>

            {/* Instagram Adopcion*/}
            <a
              href="https://www.instagram.com/adopciones_yhpe?igsh=c2J1dms0NXZnaDI2"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-green-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-5 transition group-hover:scale-110">
                  <InstagramIcon className="h-10 w-10 text-green-700" />
                </div>
              </div>

              <h3 className="mt-6 text-center text-2xl font-bold text-green-900">
                Instagram Adopciones
              </h3>

              <p className="mt-4 text-center leading-7 text-gray-600">
                Envianos un mensaje.
              </p>

              <div className="mt-8 text-center font-semibold text-green-700">
                @adopciones_yhpe  
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-900 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-4xl font-bold text-white">Cada mensaje puede salvar una vida ❤️</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-green-100">
            Si conoces un animal que necesita ayuda o deseas apoyar nuestra misión, no dudes en comunicarte con nosotros.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Contact;
