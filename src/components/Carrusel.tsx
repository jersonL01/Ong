import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  PawPrint,
} from "lucide-react";

import gatoh1 from "../assets/gatoh1.jpg";
import perroh2 from "../assets/perroh2.jpg";
import perroh1 from "../assets/perroh1.jpg";

const slides = [
  {
    eyebrow: "Rescate animal",
    title: "Rescatamos vidas",
    description:
      "Brindamos una segunda oportunidad a perros y gatos abandonados, ofreciéndoles atención, alimento y mucho amor.",
    image: gatoh1,
  },
  {
    eyebrow: "Adopción responsable",
    title: "Cada adopción cambia una historia",
    description:
      "Conectamos animales rescatados con familias responsables que les entregan un hogar para siempre.",
    image: perroh2,
  },
  {
    eyebrow: "Juntos hacemos la diferencia",
    title: "Tu ayuda salva vidas",
    description:
      "Gracias al apoyo de nuestra comunidad y al trabajo de nuestros voluntarios podemos seguir rescatando animales.",
    image: perroh1,
  },
];

export default function Carrusel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);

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
    <section className="relative h-[620px] w-full overflow-hidden bg-black md:h-[680px] lg:h-[720px]">
      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = current === index;

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isActive
                ? "z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            {/* Imagen */}
            <img
              src={slide.image}
              alt={slide.title}
              className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Degradado desde izquierda */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />

            {/* Degradado inferior */}
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/55 to-transparent" />

            {/* Contenido */}
            <div className="absolute inset-0">
              <div className="mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10 lg:px-16">
                <div
                  className={`max-w-2xl transition-all duration-1000 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                >
                  {/* Eyebrow */}
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                    <PawPrint
                      size={15}
                      className="text-orange-400"
                    />

                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/90">
                      {slide.eyebrow}
                    </span>
                  </div>

                  {/* Icono */}
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 backdrop-blur-sm">
                    <Heart
                      size={27}
                      strokeWidth={2}
                      className="text-orange-400"
                    />
                  </div>

                  {/* Título */}
                  <h1 className="max-w-xl text-4xl font-black leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
                    {slide.title}
                  </h1>

                  {/* Línea */}
                  <div className="my-6 h-1 w-16 rounded-full bg-orange-500" />

                  {/* Descripción */}
                  <p className="max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Flecha izquierda */}
      <button
        onClick={prev}
        aria-label="Imagen anterior"
        className="
          absolute left-5 top-1/2 z-30
          flex h-12 w-12 -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-white/20
          bg-black/25
          text-white
          backdrop-blur-md
          transition-all duration-300
          hover:scale-110
          hover:border-orange-400
          hover:bg-orange-500
          sm:left-8
        "
      >
        <ChevronLeft size={24} />
      </button>

      {/* Flecha derecha */}
      <button
        onClick={next}
        aria-label="Imagen siguiente"
        className="
          absolute right-5 top-1/2 z-30
          flex h-12 w-12 -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-white/20
          bg-black/25
          text-white
          backdrop-blur-md
          transition-all duration-300
          hover:scale-110
          hover:border-orange-400
          hover:bg-orange-500
          sm:right-8
        "
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Ir a imagen ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              current === index
                ? "w-8 bg-orange-500"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Número de slide */}
      <div className="absolute bottom-9 right-8 z-30 hidden items-center gap-2 text-sm font-semibold text-white/70 md:flex">
        <span className="text-orange-400">
          0{current + 1}
        </span>

        <span className="h-px w-7 bg-white/30" />

        <span>0{slides.length}</span>
      </div>
    </section>
  );
}