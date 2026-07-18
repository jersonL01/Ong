import { Heart, PawPrint } from "lucide-react";

const mascotas = [
  {
    id: 1,
    nombre: "Max",
    tipo: "Perro",
    imagen: "/mascotas/perro1.jpg",
    historia:
      "Fue encontrado desnutrido en las calles. Después de varios meses de recuperación, hoy vive feliz con una familia que lo ama.",
  },
  {
    id: 2,
    nombre: "Luna",
    tipo: "Gata",
    imagen: "/mascotas/gato1.jpg",
    historia:
      "Fue rescatada siendo una cachorra. Actualmente disfruta de un hogar lleno de cariño y cuidados.",
  },
  {
    id: 3,
    nombre: "Rocky",
    tipo: "Perro",
    imagen: "/mascotas/perro2.jpg",
    historia:
      "Vivía abandonado cerca de una carretera. Hoy corre todos los días junto a su nueva familia.",
  },
];

function HistoriasRescate() {
  return (
    <section
      id="historias"
      className="bg-green-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
            <Heart size={18} />
            Historias con Final Feliz
          </span>

          <h2 className="mt-6 text-5xl font-bold text-green-900">
            Cada rescate merece un hogar
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
            Gracias al esfuerzo de voluntarios, veterinarios y familias
            adoptantes, cientos de animales hoy disfrutan de una nueva vida.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {mascotas.map((mascota) => (
            <div
              key={mascota.id}
              className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={mascota.imagen}
                alt={mascota.nombre}
                className="h-72 w-full object-cover"
              />

              <div className="p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-green-900">
                    {mascota.nombre}
                  </h3>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    Adoptado ❤️
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-orange-500">
                  <PawPrint size={18} />
                  <span>{mascota.tipo}</span>
                </div>

                <p className="mt-5 leading-7 text-gray-600">
                  {mascota.historia}
                </p>

                <button className="mt-7 w-full rounded-xl bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800">
                  Leer historia
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-green-800 px-8 py-14 text-center text-white">
          <h3 className="text-4xl font-bold">
            Tú también puedes cambiar una vida
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-green-100">
            Adoptando, donando o siendo voluntario ayudas a que más perros y
            gatos abandonados tengan la oportunidad de encontrar un hogar lleno
            de amor.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#adopciones"
              className="rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Adoptar
            </a>

            <a
              href="#contacto"
              className="rounded-full border-2 border-white px-8 py-4 font-semibold transition hover:bg-white hover:text-green-800"
            >
              Ser voluntario
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HistoriasRescate;