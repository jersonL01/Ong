import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

const slides = [
  {
    title: "Rescatamos vidas",
    description:
      "Brindamos una segunda oportunidad a perros y gatos abandonados, ofreciéndoles atención, alimento y mucho amor.",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a",
  },
  {
    title: "Cada adopción cambia una historia",
    description:
      "Conectamos animales rescatados con familias responsables que les entregan un hogar para siempre.",
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d",
  },
  {
    title: "Tu ayuda salva vidas",
    description:
      "Gracias a las donaciones y al trabajo de nuestros voluntarios podemos seguir rescatando animales.",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
  },
];

export default function Carrusel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section className="relative h-[80vh] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-3xl px-6 text-center text-white">

              <Heart
                className="mx-auto mb-6 text-orange-400"
                size={55}
              />

              <h2 className="text-5xl font-bold">
                {slide.title}
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-200">
                {slide.description}
              </p>

              <div className="mt-10 flex justify-center gap-4">
                <button className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white transition hover:bg-orange-600">
                  Adoptar
                </button>

                <button className="rounded-full border border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-green-900">
                  Donar
                </button>
              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Flechas */}

      <button
        onClick={prev}
        className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur hover:bg-white/40"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur hover:bg-white/40"
      >
        <ChevronRight />
      </button>

      {/* Indicadores */}

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all ${
              current === index
                ? "w-8 bg-orange-500"
                : "w-3 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}