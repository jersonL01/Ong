import { useMemo, useState } from "react";
import {
  Heart,
  Calendar,
  MapPin,
  PawPrint,
  ArrowRight,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

const rescates = [
  {
    nombre: "Gatos",
    fecha: "15 Julio 2026",
    lugar: "Santiago",
    historia: "Gatos rescatados por abandono.",
    imagen: "/imagen/img1.jpeg",
  },
  {
    nombre: "Caballos",
    fecha: "18 Julio 2026",
    lugar: "Limache",
    historia:
      "Nos encontramos con 3 caballos en Limache y en pésimo estado.",
    imagen: "/imagen/img2.jpeg",
  },
  {
    nombre: "Apolo",
    fecha: "Marzo 2026",
    lugar: "Santiago",
    historia:
      "Fue rescatada junto a sus cachorros y ahora todos encontraron una nueva oportunidad.",
    imagen: "/imagen/img3.jpeg",
  },
  {
    nombre: "Cachorro",
    fecha: "2 Julio 2026",
    lugar: "Santiago",
    historia:
      "Tiene 4 meses y busca un hogar cálido y lleno de amor.",
    imagen: "/imagen/img4.jpeg",
  },
  {
    nombre: "Gatito",
    fecha: "30 Junio 2026",
    lugar: "Santiago",
    historia:
      "Necesita un hogar. Fue operado y esterilizado.",
    imagen: "/imagen/img5.jpeg",
  },
  {
    nombre: "Almbrito",
    fecha: "25 Junio 2026",
    lugar: "Santiago",
    historia:
      "Tiene 5 años y está esperando una familia.",
    imagen: "/imagen/img6.jpeg",
  },
  {
    nombre: "Perrito",
    fecha: "20 Junio 2026",
    lugar: "Santiago",
    historia:
      "Tiene 12 años y busca un hogar donde recibir cariño.",
    imagen: "/imagen/img7.jpeg",
  },
  {
    nombre: "Necesitamos ayuda",
    fecha: "18 Julio 2026",
    lugar: "Santiago",
    historia:
      "Necesitamos donaciones para continuar ayudando a animales abandonados.",
    imagen: "/imagen/img8.jpeg",
  },
  {
    nombre: "Perrito",
    fecha: "01 Julio 2026",
    lugar: "Santiago",
    historia:
      "Es muy dócil y tímido. Está esperando encontrar una familia.",
    imagen: "/imagen/img9.jpeg",
  },
];

export default function Historias() {
  const [busqueda, setBusqueda] = useState("");

  const historias = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    if (!texto) return rescates;

    return rescates.filter((animal) =>
      `${animal.nombre} ${animal.lugar} ${animal.historia}`
        .toLowerCase()
        .includes(texto)
    );
  }, [busqueda]);

  return (
    <main className="bg-[#f7fcf8]">
      {/* HERO */}
      <section className="relative overflow-hidden px-5 pb-14 pt-20 lg:pt-24">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-green-200/30 blur-[120px]" />
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-orange-200/30 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
              <Heart size={15} />
              Historias de rescate
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-[#07572f] sm:text-5xl lg:text-6xl">
              Cada rescate cuenta
              <span className="text-orange-500"> una historia.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              Conoce algunas de las vidas que han cambiado gracias al trabajo
              de voluntarios, veterinarios y personas que apoyan nuestra misión.
            </p>
          </div>

          {/* BUSCADOR */}
          <div className="mx-auto mt-10 max-w-md">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar una historia..."
                className="
                  w-full rounded-full
                  border border-green-100
                  bg-white
                  py-4 pl-13 pr-5
                  text-sm text-gray-700
                  shadow-sm
                  outline-none
                  transition
                  placeholder:text-gray-400
                  focus:border-green-400
                  focus:ring-4
                  focus:ring-green-100
                "
              />
            </div>

            {busqueda && (
              <p className="mt-3 text-center text-xs text-gray-500">
                {historias.length}{" "}
                {historias.length === 1
                  ? "historia encontrada"
                  : "historias encontradas"}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {historias.map((animal, index) => (
              <article
                key={`${animal.nombre}-${index}`}
                className="
                  group overflow-hidden
                  rounded-[28px]
                  border border-green-100
                  bg-white
                  shadow-[0_10px_35px_rgba(0,0,0,0.06)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
                "
              >
                {/* IMAGEN */}
                <div className="relative h-72 overflow-hidden bg-green-50">
                  <img
                    src={animal.imagen}
                    alt={animal.nombre}
                    loading="lazy"
                    className="
                      h-full w-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-110
                    "
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <h2 className="text-2xl font-black text-white drop-shadow">
                      {animal.nombre}
                    </h2>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition group-hover:rotate-12 group-hover:scale-110">
                      <PawPrint size={19} />
                    </div>
                  </div>
                </div>

                {/* INFORMACIÓN */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-gray-500">
                    <span className="flex items-center gap-2">
                      <Calendar
                        size={15}
                        className="text-green-700"
                      />
                      {animal.fecha}
                    </span>

                    <span className="flex items-center gap-2">
                      <MapPin
                        size={15}
                        className="text-orange-500"
                      />
                      {animal.lugar}
                    </span>
                  </div>

                  <p className="mt-5 min-h-[56px] text-sm leading-7 text-gray-600">
                    {animal.historia}
                  </p>

                  <Link
                    to="/contacto"
                    className="
                      group/link mt-6
                      flex items-center justify-between
                      border-t border-gray-100
                      pt-5
                      text-sm font-bold
                      text-green-800
                    "
                  >
                    Conocer más

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 transition-all duration-300 group-hover/link:bg-orange-500 group-hover/link:text-white">
                      <ArrowRight
                        size={16}
                        className="transition group-hover/link:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* SIN RESULTADOS */}
          {historias.length === 0 && (
            <div className="py-24 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                <PawPrint
                  size={35}
                  className="text-green-300"
                />
              </div>

              <h3 className="mt-5 text-xl font-black text-green-900">
                No encontramos historias
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Intenta buscar con otro nombre o lugar.
              </p>

              <button
                onClick={() => setBusqueda("")}
                className="mt-5 text-sm font-bold text-orange-500 hover:text-orange-600"
              >
                Limpiar búsqueda
              </button>
            </div>
          )}

          {/* CTA */}
          <div className="relative mt-24 overflow-hidden rounded-[36px] bg-[#07572f] px-7 py-12 text-center text-white sm:px-12 lg:py-16">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-green-400/20 blur-3xl" />
            <div className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />

            <div className="relative mx-auto max-w-3xl">
              <Heart
                size={34}
                className="mx-auto text-orange-400"
              />

              <h2 className="mt-5 text-3xl font-black sm:text-4xl">
                Tú también puedes cambiar una vida.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-100/75">
                Adoptar, donar o ayudar a difundir un caso puede convertirse
                en una nueva oportunidad para un animal.
              </p>

              <Link
                to="/contacto"
                className="
                  group mt-8 inline-flex
                  items-center gap-2
                  rounded-full
                  bg-orange-500
                  px-7 py-3.5
                  text-sm font-bold
                  transition
                  hover:bg-orange-600
                "
              >
                Quiero ayudar

                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}