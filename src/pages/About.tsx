import {
  Heart,
  ShieldCheck,
  Home,
} from "lucide-react";

function About() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-green-700 py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="inline-flex items-center gap-2 rounded-full bg-orange-400 px-5 py-2 font-semibold text-white">
            <Heart size={18} />
            Sobre Nuestra Fundación
          </span>

          <h1 className="mt-8 text-5xl font-black text-white lg:text-6xl">
            Yo Hablo
            <span className="text-orange-400"> Por Ellos</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-green-100">
            Somos una fundación comprometida con el rescate, recuperación
            y adopción responsable de perros y gatos abandonados,
            brindándoles una segunda oportunidad para vivir con amor.
          </p>

        </div>
      </section>

      {/* Historia */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

          <div>
            <img
              src="./imagen/imgabout.webp"
              alt="Fundación"
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div>

            <span className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
              Nuestra Historia
            </span>

            <h2 className="mt-6 text-4xl font-bold text-green-900">
              Todo comenzó con un rescate...
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Nuestra fundación nació gracias al deseo de ayudar a los
              animales que viven abandonados en las calles. Desde entonces
              trabajamos cada día para brindarles atención veterinaria,
              alimentación, refugio temporal y la oportunidad de encontrar
              una familia responsable.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Cada rescate representa esperanza y demuestra que, con el
              apoyo de la comunidad, podemos transformar vidas.
            </p>

          </div>

        </div>
      </section>

      {/* Misión - Visión - Valores */}

      <section className="bg-green-50 py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <h2 className="text-4xl font-bold text-green-900">
              Lo que nos inspira
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              Nuestro trabajo está guiado por principios que buscan
              mejorar la vida de los animales.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">

            <div className="rounded-3xl bg-white p-8 shadow-lg">

              <Heart className="text-orange-500" size={45} />

              <h3 className="mt-6 text-2xl font-bold text-green-900">
                Misión
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Rescatar animales abandonados, brindarles atención
                veterinaria y encontrar hogares responsables.
              </p>

            </div>

            <div className="rounded-3xl bg-white p-8 shadow-lg">

              <Home className="text-green-700" size={45} />

              <h3 className="mt-6 text-2xl font-bold text-green-900">
                Visión
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Construir una sociedad donde ningún animal tenga que vivir
                en abandono o maltrato.
              </p>

            </div>

            <div className="rounded-3xl bg-white p-8 shadow-lg">

              <ShieldCheck className="text-orange-500" size={45} />

              <h3 className="mt-6 text-2xl font-bold text-green-900">
                Valores
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                Amor, empatía, respeto, compromiso, transparencia y
                responsabilidad con cada vida que rescatamos.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-green-900 py-24">

        <div className="mx-auto max-w-5xl px-6 text-center">

          <h2 className="text-5xl font-bold text-white">
            Tú también puedes cambiar una vida
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-green-100">
            Con una adopción, una donación o siendo voluntario ayudas a
            que más perros y gatos abandonados tengan la oportunidad de
            vivir en un hogar lleno de amor.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <a
              href="/contacto"
              className="rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Quiero ayudar
            </a>

            <a
              href="/historias"
              className="rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-green-900"
            >
              Ver historias
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;