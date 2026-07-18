import {
  Heart,
  PawPrint,
  Home,
  HandHelping,
  ArrowRight,
} from "lucide-react";

function HeroFundacion() {
  return (
    <section
      id="inicio"
      className="bg-gradient-to-br from-green-50 to-white py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-3">

        {/* ===========================
            COLUMNA 1
        ============================ */}

        <div className="flex flex-col justify-center">

          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            <Heart size={18} />
            Fundación de Rescate Animal
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-green-900">
            Rescatamos animales
            <br />
            <span className="text-orange-500">
              cambiamos sus vidas
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Nuestra misión es rescatar perros y gatos abandonados,
            brindarles atención veterinaria, alimentación y un hogar
            temporal hasta encontrar una familia responsable que los
            ame para siempre.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#adopciones"
              className="flex items-center gap-2 rounded-full bg-green-700 px-7 py-4 font-semibold text-white transition hover:bg-green-800"
            >
              Ver mascotas
              <ArrowRight size={18} />
            </a>

            <a
              href="#donaciones"
              className="rounded-full border-2 border-orange-400 px-7 py-4 font-semibold text-orange-600 transition hover:bg-orange-400 hover:text-white"
            >
              Donar ahora
            </a>
          </div>

        </div>

        {/* ===========================
            COLUMNA 2
        ============================ */}

        <div className="flex flex-col gap-6">

          <div className="rounded-3xl border border-green-100 bg-white p-8 shadow-xl">

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-green-100 p-4">
                <PawPrint
                  className="text-green-700"
                  size={32}
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-green-900">
                  Rescatamos
                </h3>

                <p className="mt-2 text-gray-600">
                  Atendemos animales abandonados y en situación de calle.
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-3xl border border-orange-100 bg-white p-8 shadow-xl">

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-orange-100 p-4">
                <Heart
                  className="text-orange-500"
                  size={32}
                />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-green-900">
                  Cuidamos
                </h3>

                <p className="mt-2 text-gray-600">
                  Atención veterinaria, alimentación y mucho cariño.
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-3xl border border-green-100 bg-white p-8 shadow-xl">

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-green-100 p-4">
                <Home
                  className="text-green-700"
                  size={32}
                />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-green-900">
                  Encontramos un hogar
                </h3>

                <p className="mt-2 text-gray-600">
                  Promovemos adopciones responsables para cada mascota.
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-3xl border border-orange-100 bg-white p-8 shadow-xl">

            <div className="flex items-center gap-4">

              <div className="rounded-2xl bg-orange-100 p-4">
                <HandHelping
                  className="text-orange-500"
                  size={32}
                />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-green-900">
                  Necesitamos tu ayuda
                </h3>

                <p className="mt-2 text-gray-600">
                  Con donaciones y voluntarios seguimos salvando vidas.
                </p>

              </div>

            </div>

          </div>

        </div>

      <div className="mt-8 space-y-8">

  {/* Cuenta 1 */}
  <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
    <div className="mb-5 text-center">
      <h2 className="text-5xl font-extrabold text-green-900">
        Donación
      </h2>
    </div>

    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Banco
        </p>
        <p className="text-lg font-bold text-green-900">
          Banco Santander
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Tipo de Cuenta
        </p>
        <p className="text-lg font-bold text-green-900">
          Cuenta Corriente
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          N° de Cuenta
        </p>
        <p className="text-xl font-bold text-orange-500">
          7036568-5
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Titular
        </p>
        <p className="text-lg font-bold text-green-900">
          Yo Hablo Por Ellos
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          RUT
        </p>
        <p className="text-lg font-bold text-green-900">
          65.107.582-3
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Correo
        </p>
        <p className="break-all text-lg font-bold text-green-900">
          yohabloporellosong@gmail.com
        </p>
      </div>
    </div>
  </div>

  {/* Cuenta 2 */}
  <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
          
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Banco
        </p>
        <p className="text-lg font-bold text-green-900">
          Banco Estado
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Tipo de Cuenta
        </p>
        <p className="text-lg font-bold text-green-900">
          Cuenta Rut
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Titular
        </p>
        <p className="text-lg font-bold text-green-900">
          Paula Mazzei
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          RUT
        </p>
        <p className="text-lg font-bold text-green-900">
          19.080.304-k
        </p>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Correo
        </p>
        <p className="break-all text-lg font-bold text-green-900">
          yohabloporellosong@gmail.com
        </p>
      </div>
    </div>
  </div>

</div>

      </div>
    </section>
  );
}

export default HeroFundacion;