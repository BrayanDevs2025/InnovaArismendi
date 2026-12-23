import { Link } from "react-router-dom";
import FallbackImage from "../components/FallbackImage";
import WhatsAppButton from "../components/WhatsAppButton";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSettings } from "../hooks/useSettings";
import { whatsappUrl } from "../lib/format";

// Cambiar a true solo cuando las cifras estén verificadas con el cliente.
const CIFRAS_VERIFICADAS = false;

const CTA = "inline-block bg-cyan-500 hover:bg-cyan-600 px-10 py-5 rounded-xl font-bold";

export default function SistemaRestaurante() {
  useDocumentTitle("Sistema Restaurante");
  const { whatsapp } = useSettings();

  return (
    <div className="bg-black text-white min-h-screen">
      <WhatsAppButton area="tecnologia" />
      <section className="max-w-6xl mx-auto px-8 py-20">

        <Link to="/tecnologia#proyectos" className="text-cyan-400 hover:text-cyan-300">
          ← Volver a Tecnología
        </Link>

        <h1 className="text-5xl md:text-6xl font-black mt-6">
          Sistema Restaurante
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Desarrollo de una plataforma integral para administrar mesas,
          pedidos, inventario, ventas y reportes en tiempo real.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <FallbackImage src="/proyectos/restaurante/dashboard.jpg" alt="Dashboard" className="rounded-2xl border border-cyan-500/20" />
          <FallbackImage src="/proyectos/restaurante/inventario.jpg" alt="Inventario" className="rounded-2xl border border-cyan-500/20" />
          <FallbackImage src="/proyectos/restaurante/mesas.jpg" alt="Mesas" className="rounded-2xl border border-cyan-500/20" />
          <FallbackImage src="/proyectos/restaurante/reportes.jpg" alt="Reportes" className="rounded-2xl border border-cyan-500/20" />
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-cyan-400">Problema</h2>
            <p className="mt-4 text-gray-300">
              El restaurante llevaba pedidos manualmente, el inventario no estaba sincronizado
              y los cierres de caja consumían varias horas al día.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-cyan-400">Solución</h2>
            <p className="mt-4 text-gray-300">
              Implementamos un sistema web con React, Node.js y MongoDB,
              con autenticación por roles, inventario en tiempo real y reportes automáticos.
            </p>
          </div>
        </div>

        {CIFRAS_VERIFICADAS && <div className="mt-16 bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-400">Resultados obtenidos</h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
            <div>
              <p className="text-5xl font-black text-cyan-400">40%</p>
              <p className="mt-2 text-gray-300">Reducción del tiempo de atención</p>
            </div>

            <div>
              <p className="text-5xl font-black text-cyan-400">95%</p>
              <p className="mt-2 text-gray-300">Precisión del inventario</p>
            </div>

            <div>
              <p className="text-5xl font-black text-cyan-400">24/7</p>
              <p className="mt-2 text-gray-300">Reportes automáticos disponibles</p>
            </div>
          </div>
        </div>}

        <div className="mt-16 text-center">
          {whatsapp ? (
            <a href={whatsappUrl(whatsapp, "Hola, quiero un sistema similar al Sistema Restaurante.")} target="_blank" rel="noreferrer" className={CTA}>
              Quiero un sistema similar
            </a>
          ) : (
            <Link to="/contacto?tipo=asesoria&area=tecnologia&proyecto=Sistema%20Restaurante" className={CTA}>
              Quiero un sistema similar
            </Link>
          )}
        </div>

      </section>
    </div>
  );
}