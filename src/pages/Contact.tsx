import {
  Heart,
  PawPrint,
  ArrowUpRight,
  ShieldCheck,
  MessageCircle,
  HandHeart,
  Home,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

const redes = [
  {
    nombre: "Facebook",
    usuario: "Yo Hablo Por Ellos",
    descripcion:
      "Rescates, noticias, campañas y novedades de nuestra fundación.",
    url: "https://www.facebook.com/share/1FukSLhigP/",
    icono: FaFacebookF,
    color: "blue",
  },
  {
    nombre: "Instagram Rescates",
    usuario: "@yohabloporellosong",
    descripcion:
      "Conoce nuestros rescates, recuperaciones y actividades.",
    url: "https://www.instagram.com/yohabloporellosong?igsh=MWE1NDJ0ejhyazZqdA==",
    icono: FaInstagram,
    color: "orange",
  },
  {
    nombre: "Instagram Adopciones",
    usuario: "@adopciones_yhpe",
    descripcion:
      "Animales que buscan una familia y una segunda oportunidad.",
    url: "https://www.instagram.com/adopciones_yhpe?igsh=c2J1dms0NXZnaDI2",
    icono: FaInstagram,
    color: "green",
  },
];

const motivos = [
  {
    titulo: "Rescate",
    texto: "Encontraste un animal que necesita ayuda.",
    icono: PawPrint,
  },
  {
    titulo: "Adopción",
    texto: "Quieres conocer o adoptar uno de nuestros animales.",
    icono: Home,
  },
  {
    titulo: "Colaboración",
    texto: "Quieres donar o entregar un hogar temporal.",
    icono: HandHeart,
  },
];

const estilos = {
  blue: {
    card: `
      border-blue-100
      bg-gradient-to-br
      from-white
      via-blue-50/60
      to-blue-100/40
      hover:border-blue-300
    `,
    icon: "bg-blue-100 text-blue-600",
    arrow: "group-hover:bg-blue-600",
    badge: "bg-blue-100 text-blue-700",
    user: "text-blue-700",
    bar: "bg-blue-500",
  },

  orange: {
    card: `
      border-orange-100
      bg-gradient-to-br
      from-white
      via-orange-50/60
      to-orange-100/40
      hover:border-orange-300
    `,
    icon: "bg-orange-100 text-orange-500",
    arrow: "group-hover:bg-orange-500",
    badge: "bg-orange-100 text-orange-700",
    user: "text-orange-600",
    bar: "bg-orange-500",
  },

  green: {
    card: `
      border-green-100
      bg-gradient-to-br
      from-white
      via-green-50/70
      to-green-100/50
      hover:border-green-300
    `,
    icon: "bg-green-100 text-green-700",
    arrow: "group-hover:bg-green-700",
    badge: "bg-green-100 text-green-700",
    user: "text-green-700",
    bar: "bg-green-600",
  },
};

export default function Contact() {
  return (
    <main className="overflow-hidden bg-[#f7fcf8]">

      {/* HERO */}
      <section className="relative bg-[#07572f] px-6 py-24 text-white lg:py-28">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-green-400/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-400/10 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]">
            <MessageCircle
              size={15}
              className="text-orange-400"
            />
            Contáctanos
          </span>

          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Estamos aquí para
            <span className="text-orange-400"> ayudarte.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-green-100/75 sm:text-lg">
            Si encontraste un animal, quieres adoptar, colaborar o conocer más
            sobre nuestra labor, comunícate con nosotros a través de nuestros
            canales oficiales.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">

            {["Rescates", "Adopciones", "Voluntariado"].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-black/10 px-4 py-2 text-xs font-semibold text-green-100"
              >
                <ShieldCheck
                  size={14}
                  className="text-orange-400"
                />

                {item}
              </span>
            ))}

          </div>
        </div>
      </section>

      {/* MOTIVOS DE CONTACTO */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-5 md:grid-cols-3">

            {motivos.map(({ titulo, texto, icono: Icon }) => (
              <article
                key={titulo}
                className="
                  flex items-start gap-4
                  rounded-3xl
                  border border-green-100
                  bg-white
                  p-6
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-lg
                "
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-black text-green-950">
                    {titulo}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {texto}
                  </p>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* REDES SOCIALES */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">

          {/* Encabezado */}
          <div className="flex flex-col gap-5 border-b border-green-900/10 pb-8 md:flex-row md:items-end md:justify-between">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Canales oficiales
              </span>

              <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                Conecta con nosotros
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500 md:text-right">
              Síguenos para conocer rescates, campañas, adopciones disponibles
              y novedades de nuestra fundación.
            </p>

          </div>

          {/* Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {redes.map((red) => {
              const Icon = red.icono;
              const estilo =
                estilos[red.color as keyof typeof estilos];

              return (
                <a
                  key={red.nombre}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    group relative overflow-hidden
                    rounded-[28px]
                    border
                    p-7
                    shadow-[0_8px_30px_rgba(0,0,0,0.05)]
                    transition-all duration-300
                    hover:-translate-y-2
                    hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
                    ${estilo.card}
                  `}
                >

                  {/* Barra superior */}
                  <div
                    className={`absolute inset-x-0 top-0 h-1 ${estilo.bar}`}
                  />

                  {/* Iconos */}
                  <div className="flex items-start justify-between">

                    <div
                      className={`
                        flex h-14 w-14
                        items-center justify-center
                        rounded-2xl
                        transition-transform duration-300
                        group-hover:scale-110
                        ${estilo.icon}
                      `}
                    >
                      <Icon size={24} />
                    </div>

                    <div
                      className={`
                        flex h-10 w-10
                        items-center justify-center
                        rounded-full
                        bg-white/80
                        text-gray-400
                        shadow-sm
                        transition-all duration-300
                        group-hover:text-white
                        ${estilo.arrow}
                      `}
                    >
                      <ArrowUpRight size={18} />
                    </div>

                  </div>

                  {/* Canal oficial */}
                  <span
                    className={`
                      mt-5 inline-flex
                      rounded-full
                      px-3 py-1
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.15em]
                      ${estilo.badge}
                    `}
                  >
                    Canal oficial
                  </span>

                  {/* Nombre */}
                  <h3 className="mt-5 text-xl font-black text-green-950">
                    {red.nombre}
                  </h3>

                  {/* Descripción */}
                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-600">
                    {red.descripcion}
                  </p>

                  {/* Usuario */}
                  <div className="mt-7 border-t border-black/5 pt-5">

                    <span
                      className={`text-sm font-black ${estilo.user}`}
                    >
                      {red.usuario}
                    </span>

                  </div>

                </a>
              );
            })}

          </div>
        </div>
      </section>

      {/* BLOQUE SEGURIDAD */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid overflow-hidden rounded-[32px] border border-green-100 bg-white shadow-sm lg:grid-cols-[1fr_1.2fr]">

            {/* Seguridad */}
            <div className="bg-green-50 p-8 sm:p-10">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-700 text-white">
                <ShieldCheck size={23} />
              </div>

              <h3 className="mt-6 text-2xl font-black text-green-950">
                Comunícate de forma segura
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Utiliza siempre nuestros perfiles oficiales para comunicarte
                con la fundación y verificar información relacionada con
                rescates, adopciones o campañas.
              </p>

            </div>

            {/* Información necesaria */}
            <div className="p-8 sm:p-10">

              <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                Al escribirnos
              </span>

              <h3 className="mt-3 text-2xl font-black text-green-950">
                Ayúdanos con la información necesaria
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {[
                  "Describe brevemente la situación.",
                  "Indica la comuna o ubicación general.",
                  "Adjunta fotografías si corresponde.",
                  "Cuéntanos cómo podemos ayudarte.",
                ].map((texto, index) => (
                  <div
                    key={texto}
                    className="flex items-start gap-3"
                  >

                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-black text-orange-600">
                      {index + 1}
                    </span>

                    <p className="text-sm leading-6 text-gray-600">
                      {texto}
                    </p>

                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#07572f] px-7 py-14 text-center text-white lg:py-16">

          {/* Fondos */}
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-green-400/20 blur-3xl" />

          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 shadow-lg">
              <Heart size={25} />
            </div>

            <h2 className="mt-6 text-3xl font-black sm:text-4xl">
              Cada mensaje puede cambiar una vida.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-100/70">
              Detrás de cada rescate hay una persona que decidió no mirar hacia
              otro lado. Gracias por ser parte de esta comunidad.
            </p>

          </div>
        </div>
      </section>

    </main>
  );
}