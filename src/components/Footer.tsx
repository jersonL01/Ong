import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#14532d] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-white">Yo Hablo Por Ellos</h2>
            <p className="mt-4 text-green-100 leading-relaxed">
              Fundación de rescate animal dedicada a salvar, cuidar y encontrar hogares
              para perros y gatos. Únete como voluntario, dona o adopta.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-green-50">Enlaces</h3>
            <ul className="space-y-3 text-green-100">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/nosotros" className="hover:text-white transition-colors">
                  Nuestra misión
                </a>
              </li>
              <li>
                <a href="/adopciones" className="hover:text-white transition-colors">
                  Adopciones
                </a>
              </li>
              <li>
                <a href="/voluntariado" className="hover:text-white transition-colors">
                  Voluntariado
                </a>
              </li>
              <li>
                <a href="/contacto" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Support / Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-green-50">Apoya</h3>
            <ul className="space-y-3 text-green-100">
              <li>
                <a href="/campanas" className="hover:text-white transition-colors">
                  Campañas actuales
                </a>
              </li>
              <li>
                <a href="/esterilizaciones" className="hover:text-white transition-colors">
                  Esterilizaciones
                </a>
              </li>
              <li>
                <a href="/transparencia" className="hover:text-white transition-colors">
                  Transparencia y uso de fondos
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-white transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-green-50">Síguenos</h3>

            <p className="text-green-100 mb-4">
              Noticias, rescates urgentes y historias felices. Síguenos y comparte.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/1FukSLhigP/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Yo Hablo Por Ellos"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#14532d] hover:bg-green-50 transition"
              >
                <FaFacebook size={18} />
              </a>

              <a
                href="https://www.instagram.com/yohabloporellosong?igsh=MWE1NDJ0ejhyazZqdA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Yo Hablo Por Ellos"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#14532d] hover:bg-green-50 transition"
              >
                <FaInstagram size={18} />
              </a>

            </div>
          </div>
        </div>

        <div className="border-t border-green-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-green-200 text-sm">
            © {new Date().getFullYear()} Yo Hablo Por Ellos. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/politica-privacidad"
              className="text-green-200 text-sm hover:text-white transition"
            >
              Política de privacidad
            </a>
            <span className="hidden md:inline-block text-green-700">•</span>
            <a
              href="/terminos"
              className="text-green-200 text-sm hover:text-white transition"
            >
              Términos y condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
