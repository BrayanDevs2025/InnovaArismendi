import { useSearchParams } from "react-router-dom";
import { AREAS } from "../../lib/format";
import { Button, PageHeader, Panel, Status, inputClass } from "../../components/admin/ui";
import { useAction } from "../../hooks/useAction";
import { useAsync } from "../../hooks/useAsync";
import { useFeedback } from "../../hooks/useFeedback";
import { REQUEST_KIND, formatDate } from "../../lib/format";
import { deleteRequest, listRequests, setRequestStatus } from "../../services/requests";

export default function Requests() {
  const state = useAsync(listRequests);
  const { run, busy } = useAction(state.reload);
  const { confirm } = useFeedback();

  const [params, setParams] = useSearchParams();
  const area = params.get("area") ?? "";
  const list = state.data?.filter((r) => !area || (area === "sin" ? !r.area : r.area === area));

  async function remove(request) {
    if (await confirm({ title: `¿Eliminar la solicitud de ${request.name}?`, confirmLabel: "Eliminar" }))
      run(() => deleteRequest(request.id), "Solicitud eliminada.");
  }

  return (
    <>
      <PageHeader title="Solicitudes">
        <Button onClick={state.reload}>Actualizar</Button>
      </PageHeader>
      <select aria-label="Filtrar por área" value={area} className={`${inputClass} max-w-xs mb-4`}
        onChange={(e) => setParams(e.target.value ? { area: e.target.value } : {}, { replace: true })}>
        <option value="">Todas las áreas</option>
        {Object.entries(AREAS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        <option value="sin">Sin área</option>
      </select>
      <Status state={state}>
        {state.data && !list.length && <Panel>No hay solicitudes.</Panel>}
        <ul className="grid gap-4">
          {list?.map((r) => (
            <li key={r.id} className={`bg-zinc-900 border rounded-3xl p-5 ${r.status === "nuevo" ? "border-orange-500" : "border-white/10"}`}>
              <p className="text-xs uppercase tracking-widest text-orange-400">
                {AREAS[r.area] ?? "Sin área"} · {REQUEST_KIND[r.kind]} · {formatDate(r.created_at)} · {r.status === "nuevo" ? "Nueva" : "Atendida"}
              </p>
              <h2 className="mt-1 text-xl font-bold break-words">{r.name}</h2>
              <p className="text-gray-300 break-words">
                {[r.service, r.location, r.preferred_date && `Prefiere el ${formatDate(r.preferred_date)}`].filter(Boolean).join(" · ")}
              </p>
              {r.message && <p className="mt-2 text-gray-400 whitespace-pre-line break-words">{r.message}</p>}
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <a className="px-4 py-2 rounded-xl border border-white/20" href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>Llamar {r.phone}</a>
                {r.email && <a className="px-4 py-2 rounded-xl border border-white/20 break-all" href={`mailto:${r.email}`}>{r.email}</a>}
                <Button disabled={busy} onClick={() => run(() => setRequestStatus(r.id, r.status === "nuevo" ? "atendido" : "nuevo"))}>
                  {r.status === "nuevo" ? "Marcar atendida" : "Marcar como nueva"}
                </Button>
                <Button variant="danger" disabled={busy} onClick={() => remove(r)}>Eliminar</Button>
              </div>
            </li>
          ))}
        </ul>
      </Status>
    </>
  );
}
