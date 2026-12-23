import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function Home() {
  const [hovered, setActive] = useState(null);
  // En celular y tablet las dos áreas se apilan; el efecto de ancho es solo de escritorio.
  const desktop = useMediaQuery("(min-width: 1024px)");
  const active = desktop ? hovered : null;
  const navigate = useNavigate();
  useDocumentTitle();
  const openArea = (path) => (event) => {
    if (!event.target.closest("a")) navigate(path);
  };

  const leftWidth = !desktop
    ? "100%"
    : active === "construction"
      ? "80%"
      : active === "technology"
      ? "20%"
      : "50%";

  const rightWidth = !desktop
    ? "100%"
    : active === "technology"
      ? "80%"
      : active === "construction"
      ? "20%"
      : "50%";

  return (


    <section className="min-h-screen lg:h-screen flex flex-col lg:flex-row lg:overflow-hidden bg-black">
      <WhatsAppButton />

    

      {/* CONSTRUCCIÓN */}

      <motion.div
        animate={{ width: leftWidth }}
        transition={{ duration: 0.6 }}
        onMouseEnter={() => setActive("construction")}
        onMouseLeave={() => setActive(null)}
        onClick={openArea("/construccion")}
        className="relative overflow-hidden cursor-pointer min-h-screen lg:min-h-0 shrink-0 bg-gradient-to-br from-zinc-900 to-orange-950"
      >
<video
  autoPlay
  muted
  loop
  playsInline
  className="
      absolute
      inset-0
      w-full
      h-full
      object-cover
      scale-110
      pointer-events-none
  "
>
        <source
            src="/videos/Electricidad1.mp4"
            type="video/mp4"
        />
        </video>

     <div className="absolute inset-0 bg-black/50 pointer-events-none" />

<div
  className="
    relative
    z-50
    flex
    justify-center
    items-center
    h-full
    px-4
    py-10
    md:px-10
  "
>

    

  <div
    className="
      bg-black/30
      backdrop-blur-2xl
      border
      border-orange-400/30
      rounded-[32px]
      p-6
      sm:p-10
      w-full
      max-w-2xl
      text-center
      shadow-[0_0_50px_rgba(249,115,22,0.25)]
      transition-all
      duration-500
      group-hover:scale-105
      group-hover:border-orange-400/60
    "
  >
    {/* Icono */}
    <div className="mb-6">
      <span className="text-6xl text-orange-400">
        🏗️
      </span>
    </div>

    {/* Titulo */}
    <h3
      className="
        text-[clamp(2rem,3.9vw,3.75rem)]
        font-black
        uppercase
        text-white
        overflow-hidden
      "
    >
      CONSTRUCCIÓN
    </h3>

    {/* Línea */}
    <div
      className="
        w-20
        h-1
        bg-orange-400
        mx-auto
        mt-6
        rounded-full
      "
    />

    {/* Descripción */}
    <p
      className="
        mt-8
        text-xl
        text-gray-200
        leading-relaxed
      "
    >
      Remodelaciones, electricidad,
      mantenimiento y soluciones
      integrales para hogares
      y empresas.
    </p>

    {/* Servicios */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-2 xl:gap-6 mt-10">

    <div className="flex flex-col items-center">
    <div className="text-3xl mb-2">🔨</div>

    {active !== "technology" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Remodelaciones
        </span>
    )}
    </div>

    <div className="flex flex-col items-center">
    <div className="text-3xl mb-2">⚡</div>

    {active !== "technology" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Electricidad
        </span>
    )}
    </div>

    <div className="flex flex-col items-center">
    <div className="text-3xl mb-2">⚙️</div>

    {active !== "technology" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Mantenimiento
        </span>
    )}
    </div>

    <div className="flex flex-col items-center">
    <div className="text-3xl mb-2">🏢</div>

    {active !== "technology" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Obras Civiles
        </span>
    )}
    </div>
    </div>

    {/* Separador */}
    <div className="w-full h-px bg-orange-400/20 mt-10" />

    {/* Botón */}
<div className="mt-10">
<Link
  to="/construccion"
  className="
    inline-block
    mt-10
    bg-orange-500
    hover:bg-orange-600
    px-8
    py-4
    rounded-xl
    font-bold
    text-white
    relative
    z-10
  "
>
  Explorar Servicios →
</Link>
</div>
  </div>
</div>
      </motion.div>

      {/* TECNOLOGÍA */}

      <motion.div
        animate={{ width: rightWidth }}
        transition={{ duration: 0.6 }}
        onMouseEnter={() => setActive("technology")}
        onMouseLeave={() => setActive(null)}
        onClick={openArea("/tecnologia")}
        className="relative overflow-hidden cursor-pointer min-h-screen lg:min-h-0 shrink-0 bg-gradient-to-br from-zinc-900 to-cyan-950"
      >
<video
  autoPlay
  muted
  loop
  playsInline
  className="
      absolute
      inset-0
      w-full
      h-full
      object-cover
      scale-110
      pointer-events-none
  "
>
    <source
        src="/videos/Software2.mp4"
        type="video/mp4"
    />
    </video>

     <div className="absolute inset-0 bg-black/50 pointer-events-none" />

<div
  className="
    relative
    z-50
    flex
    justify-center
    items-center
    h-full
    px-4
    py-10
    md:px-10
  "
>
  <div
    className="
      bg-black/30
      backdrop-blur-2xl
      border
      border-cyan-400/30
      rounded-[32px]
      p-6
      sm:p-10
      w-full
      max-w-2xl
      text-center
      shadow-[0_0_50px_rgba(34,211,238,0.25)]
      transition-all
      duration-500
      group-hover:scale-105
      group-hover:border-cyan-400/60
    "
  >
    {/* Icono */}
    <div className="mb-6">
      <span className="text-6xl text-cyan-400">
        {"</>"}
      </span>
    </div>

    {/* Titulo */}
    <h2
    className="
        font-black
        uppercase
        text-white
        leading-none
        break-words[overflow-wrap: break-word]
        text-[clamp(2rem,3.9vw,5rem)]
        overflow-hidden
    "
    >
      TECNOLOGÍA
    </h2>

    {/* Línea */}
    <div
      className="
        w-20
        h-1
        bg-cyan-400
        mx-auto
        mt-6
        rounded-full
      "
    />

    {/* Descripción */}
    <p
      className="
        mt-8
        text-xl
        text-gray-200
        leading-relaxed
      "
    >
      Desarrollo de software,
      aplicaciones móviles,
      automatización e IoT para
      llevar tu negocio al siguiente nivel.
    </p>

    {/* Servicios */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-2 xl:gap-6 mt-10"
    >
      <div>
        <div className="text-3xl mb-2">💻</div>
                  {active !== "construction" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Software
        </span>
        )}

      </div>

      <div>
        <div className="text-3xl mb-2">📱</div>
          {active !== "construction" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Apps
        </span>
        )}
      </div>

      <div>
        <div className="text-3xl mb-2">📡</div>
                  {active !== "construction" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        IoT
        </span>
        )}
      </div>

      <div>
        <div className="text-3xl mb-2">🤖</div>
                  {active !== "construction" && (
        <span className="text-sm lg:text-[11px] xl:text-sm text-gray-300">
        Automatización
        </span>
        )}
      </div>
    </div>

    {/* Botón */}
<div className="mt-10">
<Link
  to="/tecnologia"
  className="
    inline-block
    mt-10
    bg-cyan-500
    hover:bg-cyan-600
    px-8
    py-4
    rounded-xl
    font-bold
    text-white
    relative
    z-10
  "
>
  Explorar Soluciones →
</Link>
</div>
  </div>
</div>
      </motion.div>
    </section>
  );

  
}

