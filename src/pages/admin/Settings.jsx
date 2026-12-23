import { useState } from "react";
import { Button, PageHeader, Panel, Status, inputClass } from "../../components/admin/ui";
import { useAction } from "../../hooks/useAction";
import { useAsync } from "../../hooks/useAsync";
import { useSettings } from "../../hooks/useSettings";
import { whatsappUrl } from "../../lib/format";
import { getSettings, saveSettings } from "../../services/settings";

const FIELDS = [
  ["whatsapp_number", "WhatsApp (solo dígitos, con indicativo del país)", "tel", "57XXXXXXXXXX"],
  ["contact_phone", "Teléfono de contacto", "tel", ""],
  ["contact_email", "Correo de contacto", "email", ""],
  ["meeting_url", "Enlace para agendar reuniones (https://, Calendly u otro)", "url", "Vacío = formulario propio"],
  ["portfolio_title", "Título del portafolio", "text", "PROYECTOS REALIZADOS"],
  ["portfolio_subtitle", "Texto bajo el título", "text", "Opcional"],
];

export default function Settings() {
  const state = useAsync(getSettings);
  return (
    <>
      <PageHeader title="Configuración" />
      <Status state={state}>{state.data && <Form settings={state.data} />}</Status>
    </>
  );
}

function Form({ settings }) {
  const { reload } = useSettings();
  const { run, busy } = useAction(reload);
  const [values, setValues] = useState(() => Object.fromEntries(FIELDS.map(([k]) => [k, settings[k] ?? ""])));
  const number = values.whatsapp_number.replace(/\D/g, "");

  function submit(event) {
    event.preventDefault();
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
    clean.whatsapp_number = number;
    run(() => saveSettings(clean), "Configuración guardada.");
  }

  return (
    <Panel className="max-w-2xl">
      <form onSubmit={submit} className="grid gap-5">
        {FIELDS.map(([key, label, type, placeholder]) => (
          <label key={key} className="grid gap-2">
            {label}
            <input type={type} placeholder={placeholder} value={values[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })} className={inputClass} />
          </label>
        ))}
        {number && (
          <a href={whatsappUrl(number, "Prueba desde el panel")} target="_blank" rel="noreferrer" className="text-orange-400 underline">
            Probar este número en WhatsApp
          </a>
        )}
        <Button type="submit" variant="primary" className="py-4" disabled={busy}>Guardar configuración</Button>
      </form>
    </Panel>
  );
}
