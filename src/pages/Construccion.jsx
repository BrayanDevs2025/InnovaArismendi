import { Link } from "react-router-dom";
import PortfolioSection from "../components/PortfolioSection";
import WhatsAppButton from "../components/WhatsAppButton";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const QUOTE = "/contacto?tipo=cotizacion&area=construccion";

export default function Construccion() {
  useDocumentTitle("Construcción");
  const verProyectos = () => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="bg-black text-white overflow-hidden">
      <WhatsAppButton />
      {/* HERO */}
      <section className="relative min-h-screen py-16 flex items-center justify-center">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#f9731650,transparent_70%)]" />

        <div className="relative z-10 text-center px-8">

          <span className="uppercase tracking-[0.4em] text-orange-400 font-semibold">
            TecnoSoluciones Integrales
          </span>

          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-8xl font-black leading-none">
            CONSTRUIMOS
            <br />
            ESPACIOS QUE
            <span className="text-orange-400">
              {" "}TRANSFORMAN
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto">
            Remodelaciones, instalaciones eléctricas,
            mantenimiento y soluciones integrales
            para hogares, comercios e industrias.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">

            <Link to={QUOTE} className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-bold">
              Solicitar Cotización
            </Link>

            <button type="button" onClick={verProyectos} className="border border-orange-500 px-8 py-4 rounded-xl hover:bg-orange-500/10">
              Ver Proyectos
            </button>

            <Link to="/" className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-bold">
              Volver
            </Link>
          </div>

        </div>

      </section>

      {/* QUIENES SOMOS */}
      <section className="py-32 bg-zinc-950">

        <div className="max-w-6xl mx-auto px-8 text-center">

          <h2 className="text-5xl font-black">
            ¿QUIÉNES SOMOS?
          </h2>

          <div className="w-32 h-1 bg-orange-500 mx-auto mt-6 rounded-full" />

          <p className="mt-10 text-xl text-gray-400 leading-relaxed">
            Somos especialistas en construcción,
            remodelación, electricidad y mantenimiento.
            Ejecutamos proyectos con altos estándares
            de calidad, seguridad y cumplimiento.
          </p>

        </div>

      </section>

      {/* SEPARADOR */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

      {/* PROYECTOS (administrables desde /admin) */}
      <PortfolioSection />

      {/* SERVICIOS */}
      <section className="py-32 bg-zinc-950">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-5xl font-black text-center">
            SERVICIOS
          </h2>

          <div className="w-32 h-1 bg-orange-500 mx-auto mt-6 rounded-full" />

          <div className="grid md:grid-cols-4 gap-8 mt-20">

            {[
              "Remodelaciones",
              "Electricidad",
              "Mantenimiento",
              "Obras Civiles",
              "Pintura",
              "Drywall",
              "Impermeabilización",
              "Acabados"
            ].map((servicio) => (

              <Link
                key={servicio}
                to={`${QUOTE}&servicio=${encodeURIComponent(servicio)}`}
                aria-label={`Cotizar ${servicio}`}
                className="
                  bg-black
                  border
                  border-orange-500/20
                  rounded-2xl
                  p-8
                  text-center
                  hover:border-orange-500
                  hover:-translate-y-2
                  transition
                "
              >
                <h3 className="font-bold text-xl">
                  {servicio}
                </h3>

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* POR QUÉ ELEGIRNOS */}
      <section className="py-32 bg-black">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-5xl font-black text-center">
            ¿POR QUÉ ELEGIRNOS?
          </h2>

          <div className="w-32 h-1 bg-orange-500 mx-auto mt-6 rounded-full" />

          <div className="grid md:grid-cols-3 gap-10 mt-20">

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-orange-400">
                Calidad
              </h3>

              <p className="mt-4 text-gray-400">
                Materiales y procesos que garantizan
                resultados duraderos.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-orange-400">
                Cumplimiento
              </h3>

              <p className="mt-4 text-gray-400">
                Entregamos proyectos en los tiempos
                acordados con nuestros clientes.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-orange-400">
                Seguridad
              </h3>

              <p className="mt-4 text-gray-400">
                Aplicamos estándares técnicos y
                protocolos de seguridad en cada obra.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA FINAL */}
      <section className="py-40 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600">

        <div className="text-center max-w-4xl mx-auto px-8">

          <h2 className="text-4xl sm:text-6xl font-black">
            ¿TIENES UN PROYECTO
            <br />
            EN MENTE?
          </h2>

          <p className="mt-8 text-xl">
            Hagamos realidad tu proyecto con
            soluciones profesionales y confiables.
          </p>

          <div className="flex justify-center gap-6 mt-12 flex-wrap">

            <Link to={QUOTE} className="bg-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition">
              Solicitar Cotización
            </Link>

            <Link to="/contacto?tipo=visita&area=construccion" className="bg-white text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition">
              Agendar Visita
            </Link>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-orange-500/20 py-10">

        <div className="max-w-7xl mx-auto px-8 flex justify-between flex-wrap gap-6">

          <div>
            <h3 className="font-bold text-orange-400 text-xl">
              TecnoSoluciones Integrales
            </h3>

            <p className="text-gray-500 mt-2">
              Construcción • Electricidad • Mantenimiento
            </p>
          </div>

          <div className="text-gray-500">
            © 2026 Todos los derechos reservados
          </div>

        </div>

      </footer>

    </div>
  );
}