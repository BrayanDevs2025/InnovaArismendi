import TechPortfolio from "../components/TechPortfolio";
import { Link, useNavigate } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSettings } from "../hooks/useSettings";
import { whatsappUrl } from "../lib/format";

export default function Tecnologia() {

  useDocumentTitle("Tecnología");
  const navigate = useNavigate();
  const { settings, whatsapp } = useSettings();

  const solicitarAsesoria = () => {
    if (whatsapp) {
      const text = "Hola, estoy interesado en una asesoría para digitalizar mi empresa.";
      window.open(whatsappUrl(whatsapp, text), "_blank", "noopener");
    } else {
      navigate("/contacto?tipo=asesoria&area=tecnologia");
    }
  };

  const agendarReunion = () => {
    if (settings?.meeting_url) window.open(settings.meeting_url, "_blank", "noopener");
    else navigate("/contacto?tipo=reunion&area=tecnologia");
  };

  const verProyectos = () => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="bg-black text-white overflow-hidden">

      <WhatsAppButton area="tecnologia" />

      {/* HERO */}
      <section className="relative min-h-screen py-16 flex items-center justify-center">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#06b6d450,transparent_70%)]" />

        <div className="relative z-10 text-center px-8">

          <span className="uppercase tracking-[0.4em] text-cyan-400 font-semibold">
            TecnoSoluciones Integrales
          </span>

          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-8xl font-black leading-none">
            TRANSFORMAMOS
            <br />
            IDEAS EN
            <span className="text-cyan-400"> TECNOLOGÍA</span>
          </h1>

          <p className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto">
            Desarrollo de software, IoT, automatización y
            soluciones digitales para empresas modernas.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">

            <button type="button" onClick={agendarReunion} className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-bold">
              Agendar Reunión
            </button>

            <button type="button" onClick={verProyectos} className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500/10">
              Ver Proyectos
            </button>

            <Link to="/" className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-bold">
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

          <div className="w-32 h-1 bg-cyan-500 mx-auto mt-6 rounded-full" />

          <p className="mt-10 text-xl text-gray-400 leading-relaxed">
            Somos una división especializada en transformación digital,
            desarrollo de software, IoT y automatización.
            Diseñamos soluciones tecnológicas que ayudan a las empresas
            a optimizar procesos, aumentar productividad y escalar sus operaciones.
          </p>

        </div>

      </section>

      {/* SEPARADOR */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      {/* PROYECTOS */}
      <section id="proyectos" className="py-32 bg-black">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-5xl font-black text-center">
            PROYECTOS REALIZADOS
          </h2>

          <div className="w-32 h-1 bg-cyan-500 mx-auto mt-6 rounded-full" />

          <TechPortfolio>
          <div className="grid md:grid-cols-3 gap-10 mt-20">

            <Link
            to="/tecnologia/proyecto/sistema-restaurante"
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition block"
          >
            <div className="h-60 bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl"></span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition">
                Sistema Restaurante
              </h3>

              <p className="mt-4 text-gray-400">
                Plataforma para gestión de mesas, pedidos, inventario y ventas.
              </p>

              <p className="mt-6 text-cyan-400 font-semibold">
                Ver caso de éxito →
              </p>
            </div>
          </Link>

          <Link
            to="/tecnologia/proyecto/sistema-restaurante"
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition block"
          >
            <div className="h-60 bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl"></span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition">
                Sistema Restaurante
              </h3>

              <p className="mt-4 text-gray-400">
                Plataforma para gestión de mesas, pedidos, inventario y ventas.
              </p>

              <p className="mt-6 text-cyan-400 font-semibold">
                Ver caso de éxito →
              </p>
            </div>
          </Link>


        <Link
            to="/tecnologia/proyecto/sistema-restaurante"
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition block"
          >
            <div className="h-60 bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl"></span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition">
                Sistema Restaurante
              </h3>

              <p className="mt-4 text-gray-400">
                Plataforma para gestión de mesas, pedidos, inventario y ventas.
              </p>

              <p className="mt-6 text-cyan-400 font-semibold">
                Ver caso de éxito →
              </p>
            </div>
          </Link>



          <Link
            to="/tecnologia/proyecto/sistema-restaurante"
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition block"
          >
            <div className="h-60 bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl"></span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition">
                Sistema Restaurante
              </h3>

              <p className="mt-4 text-gray-400">
                Plataforma para gestión de mesas, pedidos, inventario y ventas.
              </p>

              <p className="mt-6 text-cyan-400 font-semibold">
                Ver caso de éxito →
              </p>
            </div>
          </Link>

            <Link
            to="/tecnologia/proyecto/sistema-restaurante"
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition block"
          >
            <div className="h-60 bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl"></span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition">
                Sistema Restaurante
              </h3>

              <p className="mt-4 text-gray-400">
                Plataforma para gestión de mesas, pedidos, inventario y ventas.
              </p>

              <p className="mt-6 text-cyan-400 font-semibold">
                Ver caso de éxito →
              </p>
            </div>
          </Link>

        <Link
            to="/tecnologia/proyecto/sistema-restaurante"
            className="group bg-zinc-900 rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition block"
          >
            <div className="h-60 bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center">
              <span className="text-6xl"></span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition">
                Sistema Restaurante
              </h3>

              <p className="mt-4 text-gray-400">
                Plataforma para gestión de mesas, pedidos, inventario y ventas.
              </p>

              <p className="mt-6 text-cyan-400 font-semibold">
                Ver caso de éxito →
              </p>
            </div>
          </Link>

          </div>
          </TechPortfolio>

        </div>

      </section>

      {/* TECNOLOGÍAS */}
      <section className="py-32 bg-zinc-950">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-5xl font-black text-center">
            TECNOLOGÍAS
          </h2>

          <div className="w-32 h-1 bg-cyan-500 mx-auto mt-6 rounded-full" />

          <div className="grid md:grid-cols-4 gap-8 mt-20">

            {[
              "React",
              "Node.js",
              "MongoDB",
              "Docker",
              "AWS",
              "Python",
              "ESP32",
              "TailwindCSS"
            ].map((tech) => (

              <Link
                key={tech}
                to={`/contacto?tipo=asesoria&area=tecnologia&servicio=${encodeURIComponent(tech)}`}
                aria-label={`Consultar por ${tech}`}
                className="
                  bg-black
                  border
                  border-cyan-500/20
                  rounded-2xl
                  p-8
                  text-center
                  hover:border-cyan-500
                  hover:-translate-y-2
                  transition
                "
              >
                <h3 className="font-bold text-xl">
                  {tech}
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

          <div className="w-32 h-1 bg-cyan-500 mx-auto mt-6 rounded-full" />

          <div className="grid md:grid-cols-3 gap-10 mt-20">

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-cyan-400">
                Innovación
              </h3>

              <p className="mt-4 text-gray-400">
                Soluciones modernas alineadas con las
                últimas tendencias tecnológicas.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-cyan-400">
                Escalabilidad
              </h3>

              <p className="mt-4 text-gray-400">
                Sistemas preparados para crecer junto
                con tu empresa.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-cyan-400">
                Soporte
              </h3>

              <p className="mt-4 text-gray-400">
                Acompañamiento continuo durante todo
                el ciclo de vida del proyecto.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA FINAL */}
      <section className="py-40 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600">

        <div className="text-center max-w-4xl mx-auto px-8">

          <h2 className="text-3xl sm:text-6xl font-black">
            ¿LISTO PARA DIGITALIZAR
            <br />
            TU EMPRESA?
          </h2>

          <p className="mt-8 text-xl">
            Cada día sin automatización es una oportunidad
            perdida para crecer.
          </p>

          <div className="flex justify-center gap-6 mt-12 flex-wrap">

            <button   onClick={solicitarAsesoria} className="bg-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition">
              Solicitar Asesoría
            </button>

            <button  onClick={agendarReunion} className="bg-white text-black px-10 py-5 rounded-xl font-bold hover:scale-105 transition">
              Agendar Reunión
            </button>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-cyan-500/20 py-10">

        <div className="max-w-7xl mx-auto px-8 flex justify-between flex-wrap gap-6">

          <div>
            <h3 className="font-bold text-cyan-400 text-xl">
              TecnoSoluciones Integrales
            </h3>

            <p className="text-gray-500 mt-2">
              Software • IoT • Automatización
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