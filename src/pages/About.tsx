import {
  Heart,
  ShieldCheck,
  Home,
  PawPrint,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const pilares = [
  {
    title: "Misión",
    text: "Rescatar animales abandonados, brindarles atención veterinaria y encontrar hogares responsables.",
    icon: Heart,
    color: "orange",
  },
  {
    title: "Visión",
    text: "Construir una sociedad donde ningún animal tenga que vivir en abandono o maltrato.",
    icon: Home,
    color: "green",
  },
  {
    title: "Valores",
    text: "Amor, empatía, respeto, compromiso, transparencia y responsabilidad con cada vida que rescatamos.",
    icon: ShieldCheck,
    color: "orange",
  },
];

export default function About() {
  return (
    <main className="overflow-hidden bg-[#f7fcf8]">
      {/* HERO */}
      <section className="relative bg-[#07572f] px-6 py-24 text-white lg:py-32">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-green-400/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest">
            <Heart size={15} className="text-orange-400" />
            Sobre nuestra fundación
          </span>

          <h1 className="mt-7 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Yo Hablo
            <span className="text-orange-400"> Por Ellos</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-green-100/80 sm:text-lg">
            Rescatamos, cuidamos y buscamos hogares responsables para
            animales que necesitan una segunda oportunidad.
          </p>

          <div className="mt-8 flex justify-center gap-6 text-sm text-green-100/70">
            <span className="flex items-center gap-2">
              <PawPrint size={16} className="text-orange-400" />
              Rescate
            </span>

            <span className="flex items-center gap-2">
              <Heart size={16} className="text-orange-400" />
              Protección
            </span>

            <span className="flex items-center gap-2">
              <Home size={16} className="text-orange-400" />
              Adopción
            </span>
          </div>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* Imagen */}
          <div className="relative">
            <div className="absolute -bottom-5 -right-5 h-full w-full rounded-[32px] bg-green-100" />

            <div className="group relative overflow-hidden rounded-[32px] shadow-xl">
              <img
                src="/imagen/imgabout.webp"
                alt="Fundación Yo Hablo Por Ellos"
                className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-4 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
                  Nuestra causa
                </p>

                <p className="mt-1 font-black text-green-900">
                  Darles una segunda oportunidad
                </p>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div>
            <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-700">
              Nuestra historia
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight text-green-950 sm:text-5xl">
              Todo comenzó con
              <span className="text-orange-500"> un rescate.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Nuestra fundación nació gracias al deseo de ayudar a los animales
              que viven abandonados en las calles. Desde entonces trabajamos
              cada día para brindarles atención veterinaria, alimentación,
              refugio temporal y la oportunidad de encontrar una familia.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Cada rescate representa esperanza y demuestra que, con el apoyo
              de la comunidad, podemos transformar vidas.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "Atención y recuperación veterinaria",
                "Búsqueda de hogares responsables",
                "Compromiso con cada animal rescatado",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-green-600"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="bg-green-50/70 px-6 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-green-700/60">
              Nuestro propósito
            </span>

            <h2 className="mt-4 text-4xl font-black text-green-950">
              Lo que nos inspira
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Nuestra labor está guiada por principios que buscan mejorar la
              vida de cada animal que llega hasta nosotros.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pilares.map(({ title, text, icon: Icon, color }) => (
              <article
                key={title}
                className="group rounded-[28px] border border-green-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:scale-110 ${
                    color === "orange"
                      ? "bg-orange-100 text-orange-500"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-xl font-black text-green-950">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#07572f] px-7 py-14 text-center text-white sm:px-12 lg:py-20">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-green-400/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500">
              <PawPrint size={26} />
            </div>

            <h2 className="mt-6 text-3xl font-black sm:text-4xl lg:text-5xl">
              Tú también puedes cambiar una vida.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-100/75">
              Adoptando, donando o ayudando a difundir nuestros casos puedes
              darle una nueva oportunidad a un animal.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/contacto"
                className="group flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold transition hover:bg-orange-600"
              >
                Quiero ayudar
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/historias"
                className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold transition hover:bg-white hover:text-green-900"
              >
                Ver historias
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}