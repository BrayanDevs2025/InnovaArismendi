import { Link } from "react-router-dom";
import { useSettings } from "../hooks/useSettings";
import { whatsappUrl } from "../lib/format";

const BASE =
  "fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl";

/** Botón flotante. Sin número configurado lleva al formulario de contacto. */
export default function WhatsAppButton({ area = "construccion" }) {
  const { whatsapp, loading } = useSettings();
  if (loading) return null;

  if (!whatsapp) {
    return (
      <Link
        to={`/contacto?tipo=cotizacion&area=${area}`}
        aria-label="Contactarnos"
        title="Contactarnos"
        className={`${BASE} bg-zinc-800 border border-white/20 hover:bg-zinc-700`}
      >
        💬
      </Link>
    );
  }

  return (
    <a
      href={whatsappUrl(whatsapp)}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      title="Escribir por WhatsApp"
      className={`${BASE} bg-green-500 hover:bg-green-600`}
    >
      💬
    </a>
  );
}
