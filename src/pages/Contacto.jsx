import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSettings } from "../hooks/useSettings";
import { REQUEST_KIND, formatDate, whatsappUrl } from "../lib/format";
import { isSupabaseConfigured } from "../lib/supabase";
import { toMessage } from "../services/errors";
import { sendRequest } from "../services/requests";

const SERVICES = {
  construccion: ["Remodelaciones", "Electricidad", "Mantenimiento", "Obras Civiles", "Pintura", "Drywall", "Impermeabilización", "Acabados"],
  tecnologia: ["Software a la medida", "Aplicaciones móviles", "IoT", "Automatización"],
};

const TITLES = {
  cotizacion: "Solicitar cotización",
  visita: "Agendar visita",
  asesoria: "Solicitar asesoría",
  reunion: "Agendar reunión",
};

// Clases completas (Tailwind no detecta clases armadas por partes).
const THEMES = {
  construccion: {
    text: "text-orange-400",
    input: "focus:border-orange-500",
    button: "bg-orange-500 hover:bg-orange-600",
    border: "border-orange-500/20",
  },
  tecnologia: {
    text: "text-cyan-400",
    input: "focus:border-cyan-500",
    button: "bg-cyan-500 hover:bg-cyan-600",
    border: "border-cyan-500/20",
  },
};

const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

function summary(values) {
  return [
    `Hola, soy ${values.name}. Quiero: ${TITLES[values.kind].toLowerCase()}.`,
    values.service && `Servicio: ${values.service}`,
    values.location && `Ubicación: ${values.location}`,
    values.preferred_date && `Fecha preferida: ${formatDate(values.preferred_date)}`,
    `Teléfono: ${values.phone}`,
    values.email && `Correo: ${values.email}`,
    values.message,
  ]
    .filter(Boolean)
    .join("\n");
}

function ContactForm({ params }) {
  const { settings, whatsapp, loading } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();

  const kind = params.get("tipo") in TITLES ? params.get("tipo") : "cotizacion";
  const area = params.get("area") === "tecnologia" ? "tecnologia" : "construccion";
  const theme = THEMES[area];
  const project = params.get("proyecto");
  const requested = params.get("servicio");
  const services = requested && !SERVICES[area].includes(requested) ? [requested, ...SERVICES[area]] : SERVICES[area];

  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    service: requested ?? "",
    location: "",
    preferred_date: "",
    message: project ? `Me interesa un proyecto similar a "${project}".` : "",
    website: "", // trampa para robots
  });
  const [status, setStatus] = useState({ state: "idle", error: "", sent: null });
  useDocumentTitle(TITLES[kind]);

  const set = (field) => (event) => setValues((v) => ({ ...v, [field]: event.target.value }));
  const scheduling = kind === "visita" || kind === "reunion";
  const unavailable = !isSupabaseConfigured && !loading && !whatsapp;

  async function submit(event) {
    event.preventDefault();
    if (values.website) return;
    const fields = { ...values };
    delete fields.website;
    const payload = {
      ...Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v.trim()])),
      kind,
      area,
      preferred_date: fields.preferred_date || null,
    };
    if (payload.name.length < 2 || payload.phone.replace(/\D/g, "").length < 7) {
      setStatus({ state: "idle", error: "Escribe tu nombre y un teléfono válido.", sent: null });
      return;
    }
    if (!isSupabaseConfigured) {
      window.open(whatsappUrl(whatsapp, summary(payload)), "_blank", "noopener");
      setStatus({ state: "whatsapp", error: "", sent: payload });
      return;
    }
    setStatus({ state: "sending", error: "", sent: null });
    try {
      await sendRequest(payload);
      setStatus({ state: "done", error: "", sent: payload });
    } catch (error) {
      setStatus({ state: "idle", error: toMessage(error), sent: payload });
    }
  }

  const input = `mt-2 w-full bg-black border border-white/15 rounded-xl px-4 py-3 outline-none ${theme.input}`;
  const back = () => (location.key === "default" ? navigate(`/${area}`) : navigate(-1));
  const sentLink = status.sent && whatsapp && (
    <a
      href={whatsappUrl(whatsapp, summary(status.sent))}
      target="_blank"
      rel="noreferrer"
      className="inline-block bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-bold"
    >
      {status.state === "done" ? "Enviar también por WhatsApp" : "Enviar por WhatsApp"}
    </a>
  );

  return (
    <div className="bg-black text-white min-h-screen">
      <section className="max-w-2xl mx-auto px-6 py-12 sm:py-20">
        <button type="button" onClick={back} className={`${theme.text} hover:underline`}>
          ← Volver
        </button>
        <h1 className="text-4xl sm:text-5xl font-black mt-6">{TITLES[kind]}</h1>
        <p className="mt-4 text-gray-400">
          {kind === "visita"
            ? "Cuéntanos dónde y cuándo. La fecha queda por confirmar: te contactaremos."
            : "Déjanos tus datos y te contactaremos."}
        </p>

        {status.state === "done" || status.state === "whatsapp" ? (
          <div role="status" className={`mt-10 bg-zinc-900 border ${theme.border} rounded-3xl p-8`}>
            <h2 className={`text-2xl font-bold ${theme.text}`}>
              {status.state === "done" ? "¡Solicitud recibida!" : "Termina el envío en WhatsApp"}
            </h2>
            <p className="mt-3 text-gray-300">
              {status.state === "done"
                ? `Registramos tu solicitud de ${REQUEST_KIND[kind].toLowerCase()}. Te contactaremos pronto.`
                : "Abrimos WhatsApp con tu mensaje. Debes pulsar «Enviar» allí para que nos llegue."}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {sentLink}
              <Link to={`/${area}`} className="px-6 py-3 rounded-xl border border-white/20">Continuar</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className={`mt-10 bg-zinc-900 border ${theme.border} rounded-3xl p-6 sm:p-8 grid gap-5`}>
            {unavailable && (
              <p role="alert" className="rounded-xl bg-amber-500/10 border border-amber-500/40 p-4 text-amber-200">
                El formulario todavía no está habilitado para recibir solicitudes.
              </p>
            )}
            <label>
              Nombre *
              <input required minLength={2} maxLength={100} autoComplete="name" value={values.name} onChange={set("name")} className={input} />
            </label>
            <div className="grid sm:grid-cols-2 gap-5">
              <label>
                Teléfono / WhatsApp *
                <input required type="tel" minLength={7} maxLength={30} autoComplete="tel" value={values.phone} onChange={set("phone")} className={input} />
              </label>
              <label>
                Correo
                <input type="email" maxLength={160} autoComplete="email" value={values.email} onChange={set("email")} className={input} />
              </label>
            </div>
            <label>
              Servicio
              <select value={values.service} onChange={set("service")} className={input}>
                <option value="">Selecciona una opción</option>
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {scheduling && (
              <div className="grid sm:grid-cols-2 gap-5">
                <label>
                  Fecha preferida *
                  <input required type="date" min={today()} value={values.preferred_date} onChange={set("preferred_date")} className={`${input} scheme-dark`} />
                </label>
                {kind === "visita" && (
                  <label>
                    Dirección o zona *
                    <input required maxLength={160} value={values.location} onChange={set("location")} className={input} />
                  </label>
                )}
              </div>
            )}
            <label>
              Cuéntanos sobre tu proyecto
              <textarea rows={4} maxLength={2000} value={values.message} onChange={set("message")} className={input} />
            </label>
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={set("website")} className="hidden" name="website" />
            {status.error && (
              <div role="alert" className="text-red-400">
                <p>No se pudo enviar. {status.error}</p>
                <div className="mt-3 text-white">{sentLink}</div>
              </div>
            )}
            <button type="submit" disabled={unavailable || loading || status.state === "sending"} className={`${theme.button} disabled:opacity-50 px-8 py-4 rounded-xl font-bold`}>
              {status.state === "sending" ? "Enviando…" : isSupabaseConfigured ? "Enviar solicitud" : "Enviar por WhatsApp"}
            </button>
          </form>
        )}

        {(settings?.contact_phone || settings?.contact_email) && (
          <p className="mt-8 text-center text-gray-400">
            También puedes contactarnos:{" "}
            {settings.contact_phone && (
              <a className={`${theme.text} underline`} href={`tel:${settings.contact_phone.replace(/[^\d+]/g, "")}`}>{settings.contact_phone}</a>
            )}{" "}
            {settings.contact_email && (
              <a className={`${theme.text} underline break-all`} href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a>
            )}
          </p>
        )}
      </section>
    </div>
  );
}

export default function Contacto() {
  const [params] = useSearchParams();
  return <ContactForm key={params.toString()} params={params} />;
}
