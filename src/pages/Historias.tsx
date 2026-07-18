import {
  Heart,
  Calendar,
  MapPin,
  PawPrint,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";

const rescates = [
  {
    nombre: "Gatos",
    fecha: "15 Julio 2026",
    lugar: "Santiago",
    historia:
      "Gatos rescatados por abandono.",
  },
  {
    nombre: "Caballos",
    fecha: "18 Julio 2026",
    lugar: "Limache",
    historia:
      "Nos encontramos con 3 caballos en limache y en pésimo estado.",
  },
  {
    nombre: "Apolo",
    fecha: "Marzo 2026",
    lugar: "Santiago",
    historia:
      "Fue rescatada junto a sus cachorros y ahora todos fueron adoptados.",
  },
  {
    nombre: "Cachorro",
    fecha: "2 Julio 2026",
    lugar: "Santiago",
    historia:
      "Tengo 4 meses de desamor y abadono, busco un hogar calido y lleno de amor.",
  },
  {
    nombre: "Gatito",
    fecha: "30 Junio 2026",
    lugar: "Santiago",
    historia:
      "Necesita un hogar, fue operado y esterelizaron.",
  },
  {
    nombre: "Almbrito",
    fecha: "25 Junio 2026",
    lugar: "Santiago",
    historia:
      "Tengo 5 años y necesito un hogar.",
  },
  {
    nombre: "Perrito",
    fecha: " 20 Junio 2026",
    lugar: "Santiago",
    historia:
      "Tengo 12 años y busco hogar.",
  },
  {
    nombre: "AYUDA!!!",
    fecha: "18 Julio 2026",
    lugar: "Santiago",
    historia:
      "Necesitamos donativos para seuir ayudando a los animales abandonados.",
  },
  {
    nombre: "Perrito",
    fecha: "01 Julio 2026",
    lugar: "Santiago",
    historia:
      "El es muy dócil y muy timido.",
  },
  // ...
];
function Historias() {
  return (
    <section className="mt-10 min-h-screen bg-green-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Encabezado */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
            <Heart size={18} />
            Historias de Rescate
          </span>

          <h1 className="mt-6 text-5xl font-black text-green-900">
            Cada rescate cuenta una historia
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Gracias al esfuerzo de nuestros voluntarios, veterinarios y
            personas que colaboran con la fundación, cientos de animales han
            encontrado un nuevo hogar.
          </p>
        </div>

     {/* Galería */}
<div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
  {rescates.map((animal, index) => (
    <article
      key={animal.nombre}
      className="overflow-hidden rounded-3xl bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="relative">
        {/* Contenedor con ratio y overflow-hidden para que la imagen se ajuste al card sin salirse */}
        <div className="w-full h-72 md:h-80 lg:h-96 bg-gray-100 overflow-hidden flex items-center justify-center">
          <img
            src={`/imagen/img${index + 1}.jpeg`}
            alt={animal.nombre}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      <div className="p-7">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-green-900">{animal.nombre}</h2>

          <PawPrint className="text-orange-500" />
        </div>

        <div className="mt-5 flex flex-col gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            {animal.fecha}
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={16} />
            {animal.lugar}
          </div>
        </div>

        <p className="mt-6 leading-7 text-gray-600">{animal.historia}</p>
        <Link to="/contacto" className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600">
          <Home size={18} />
          Contáctanos
        </Link>

      </div>
    </article>
  ))}
</div>


        {/* Bloque inferior */}
        <div className="mt-24 rounded-3xl bg-green-900 px-10 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">
            Tú también puedes cambiar una vida
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-green-100">
            Cada donación, adopción o acción de voluntariado nos ayuda a
            rescatar más perros y gatos que esperan una segunda oportunidad.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Historias;