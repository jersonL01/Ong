import { useState, type ComponentType } from "react";
import {
  Heart,
  PawPrint,
  Home,
  HandHelping,
  ArrowRight,
  Copy,
  Check,
  Building2,
  Mail,
  CreditCard,
  BadgeCheck,
} from "lucide-react";

const pasos = [
  {
    title: "Rescatamos",
    description: "Atendemos animales abandonados y en situación de calle.",
    icon: PawPrint,
    color: "green",
  },
  {
    title: "Cuidamos",
    description: "Entregamos atención veterinaria, alimentación y cariño.",
    icon: Heart,
    color: "orange",
  },
  {
    title: "Encontramos un hogar",
    description: "Promovemos adopciones responsables para cada mascota.",
    icon: Home,
    color: "green",
  },
  {
    title: "Necesitamos tu ayuda",
    description: "Con donaciones podemos seguir salvando vidas.",
    icon: HandHelping,
    color: "orange",
  },
];

const cuentas = {
  santander: {
    nombre: "Santander",
    banco: "Banco Santander",
    tipo: "Cuenta Corriente",
    cuenta: "7036568-5",
    titular: "Yo Hablo Por Ellos",
    rut: "65.107.582-3",
    correo: "yohabloporellosong@gmail.com",
  },
  estado: {
    nombre: "Banco Estado",
    banco: "Banco Estado",
    tipo: "Cuenta RUT",
    cuenta: "",
    titular: "Paula Mazzei",
    rut: "19.080.304-k",
    correo: "yohabloporellosong@gmail.com",
  },
};

type CuentaKey = keyof typeof cuentas;

const iconosBanco = {
  banco: Building2,
  tipo: CreditCard,
  cuenta: CreditCard,
  titular: PawPrint,
  rut: BadgeCheck,
  correo: Mail,
};

const labelsBanco = {
  banco: "Banco",
  tipo: "Tipo de cuenta",
  cuenta: "Número de cuenta",
  titular: "Titular",
  rut: "RUT",
  correo: "Correo",
};

type CampoBanco = keyof typeof labelsBanco;

export default function HeroFundacion() {
  const [cuentaActiva, setCuentaActiva] =
    useState<CuentaKey>("santander");

  const [copiado, setCopiado] = useState("");

  const cuenta = cuentas[cuentaActiva];

  const copiar = async (texto: string, campo: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(campo);

      setTimeout(() => setCopiado(""), 1500);
    } catch {
      console.error("No se pudo copiar");
    }
  };

  const copiarTodo = () => {
    const datos = [
      `Banco: ${cuenta.banco}`,
      `Tipo de cuenta: ${cuenta.tipo}`,
      cuenta.cuenta && `N° de cuenta: ${cuenta.cuenta}`,
      `Titular: ${cuenta.titular}`,
      `RUT: ${cuenta.rut}`,
      `Correo: ${cuenta.correo}`,
    ]
      .filter(Boolean)
      .join("\n");

    copiar(datos, "todos");
  };

  const campos = (
    ["banco", "tipo", "cuenta", "titular", "rut", "correo"] as CampoBanco[]
  ).filter((campo) => cuenta[campo]);

  return (
    <section
      id="fundacion"
      className="relative overflow-hidden bg-[#f7fcf8] py-20 lg:py-28"
    >
      {/* Fondo */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-200/30 blur-[120px]" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-orange-200/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mb-14 flex flex-col gap-6 border-b border-green-900/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
              <Heart size={15} />
              Fundación de Rescate Animal
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight text-[#07572f] sm:text-5xl lg:text-6xl">
              Rescatamos animales,
              <br />
              <span className="text-orange-500">
                transformamos historias.
              </span>
            </h2>
          </div>

        <div className="flex justify-center lg:justify-end">
          <img
            src="/logo-ong.png"
            alt="Logo Yo Hablo Por Ellos"
            className="h-28 w-28 object-contain sm:h-32 sm:w-32 lg:h-36 lg:w-36"
          />
        </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Misión */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-green-700/60">
              Nuestra misión
            </span>

            <h3 className="mt-4 text-3xl font-black leading-tight text-green-950">
              Una segunda oportunidad puede{" "}
              <span className="text-orange-500">cambiarlo todo.</span>
            </h3>

            <p className="mt-6 leading-8 text-gray-600">
              Rescatamos perros y gatos abandonados, les entregamos atención
              veterinaria, alimentación y un hogar temporal hasta encontrar una
              familia responsable.
            </p>

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-green-100 bg-white p-5">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <BadgeCheck size={22} />
              </div>

              <div>
                <h4 className="font-bold text-green-950">
                  Adopción responsable
                </h4>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Buscamos hogares comprometidos con el bienestar de cada animal.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#adopciones"
                className="group flex items-center gap-2 rounded-full bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-green-800"
              >
                Ver mascotas
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#donaciones"
                className="flex items-center gap-2 rounded-full border border-orange-300 bg-white px-6 py-3.5 text-sm font-bold text-orange-600 transition hover:bg-orange-500 hover:text-white"
              >
                Donar ahora
                <Heart size={17} />
              </a>
            </div>
          </div>

          {/* Pasos */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {pasos.map(({ title, description, icon: Icon, color }, index) => (
              <div
                key={title}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="absolute right-4 top-2 text-4xl font-black text-gray-100">
                  0{index + 1}
                </span>

                <div
                  className={`rounded-2xl p-4 transition group-hover:scale-110 ${
                    color === "green"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-500"
                  }`}
                >
                  <Icon size={24} />
                </div>

                <div className="relative">
                  <h4 className="font-black text-green-950">{title}</h4>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Donaciones */}
          <div
            id="donaciones"
            className="relative overflow-hidden rounded-[30px] bg-[#07572f] p-6 text-white shadow-2xl"
          >
            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-green-400/20 blur-3xl" />

            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-widest text-green-200">
                Tu aporte importa
              </span>

              <div className="mt-2 flex items-center justify-between">
                <h3 className="text-4xl font-black">
                  Donación<span className="text-orange-400">.</span>
                </h3>

                <Heart className="text-orange-400" />
              </div>

              <p className="mt-2 text-sm text-green-100/70">
                Selecciona una cuenta y copia sus datos.
              </p>

              {/* Bancos */}
              <div className="my-6 grid grid-cols-2 rounded-2xl bg-black/15 p-1">
                {(Object.keys(cuentas) as CuentaKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setCuentaActiva(key)}
                    className={`rounded-xl px-3 py-3 text-xs font-bold transition ${
                      cuentaActiva === key
                        ? "bg-white text-green-900"
                        : "text-green-100 hover:bg-white/10"
                    }`}
                  >
                    {cuentas[key].nombre}
                  </button>
                ))}
              </div>

              {/* Datos */}
              <div className="space-y-2">
                {campos.map((campo) => (
                  <DatoBanco
                    key={campo}
                    icon={iconosBanco[campo]}
                    label={labelsBanco[campo]}
                    value={cuenta[campo]}
                    copied={copiado === campo}
                    onCopy={() => copiar(cuenta[campo], campo)}
                    highlight={campo === "cuenta"}
                  />
                ))}
              </div>

              <button
                onClick={copiarTodo}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-4 text-sm font-bold transition hover:bg-orange-600"
              >
                {copiado === "todos" ? (
                  <>
                    <Check size={18} />
                    Datos copiados
                  </>
                ) : (
                  <>
                    <Copy size={17} />
                    Copiar todos los datos
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface DatoBancoProps {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  copied: boolean;
  highlight?: boolean;
  onCopy: () => void;
}

function DatoBanco({
  icon: Icon,
  label,
  value,
  copied,
  highlight,
  onCopy,
}: DatoBancoProps) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 transition hover:bg-white/[0.12]">
      <div className="rounded-xl bg-white/10 p-2.5">
        <Icon
          size={16}
          className={highlight ? "text-orange-400" : "text-green-200"}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-bold uppercase tracking-wider text-green-200/60">
          {label}
        </p>

        <p
          className={`truncate text-sm font-bold ${
            highlight ? "text-orange-400" : "text-white"
          }`}
        >
          {value}
        </p>
      </div>

      <button
        onClick={onCopy}
        title={`Copiar ${label}`}
        className="rounded-xl p-2.5 text-white/50 transition hover:bg-white/10 hover:text-white"
      >
        {copied ? (
          <Check size={16} className="text-green-300" />
        ) : (
          <Copy size={15} />
        )}
      </button>
    </div>
  );
}