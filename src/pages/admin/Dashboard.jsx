import { AREAS } from "../../lib/format";
import { Link } from "react-router-dom";
import { PageHeader, Panel, Status } from "../../components/admin/ui";
import { useAsync } from "../../hooks/useAsync";
import { useSettings } from "../../hooks/useSettings";
import { listAllProjects } from "../../services/projects";
import { listRequests } from "../../services/requests";

const load = async () => {
  const [projects, requests] = await Promise.all([listAllProjects(), listRequests()]);
  return { projects, requests };
};

export default function Dashboard() {
  const state = useAsync(load);
  const { whatsapp, loading } = useSettings();

  return (
    <>
      <PageHeader title="Dashboard">
        <Link to="/admin/proyectos/nuevo" className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-xl font-bold">+ Nuevo proyecto</Link>
      </PageHeader>
      <Status state={state}>
        {state.data && <Summary {...state.data} />}
      </Status>
      {!loading && !whatsapp && (
        <Panel className="mt-6">
          <p className="text-amber-200">
            WhatsApp sin configurar: los botones llevan al formulario de contacto.{" "}
            <Link to="/admin/configuracion" className="underline">Agregar número</Link>
          </p>
        </Panel>
      )}
    </>
  );
}

function Summary({ projects, requests }) {
  const incomplete = projects.filter((p) => p.publication === "publicado" && !p.photos.length);
  const fresh = requests.filter((r) => r.status === "nuevo").length;
  const unassigned = requests.filter((r) => !r.area).length;

  return (
    <>
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(AREAS).map(([area, name]) => {
          const list = projects.filter((p) => p.area === area);
          const count = (publication) => list.filter((p) => p.publication === publication).length;
          const rows = [
            ["Proyectos", list.length], ["Publicados", count("publicado")], ["Borradores", count("borrador")],
            ["Archivados", count("archivado")], ["Destacados", list.filter((p) => p.featured).length],
          ];
          return (
            <Panel key={area}>
              <h2 className="text-xl font-bold text-orange-400">{name}</h2>
              <dl className="mt-3 grid gap-2">
                {rows.map(([label, value]) => (
                  <div key={label} className="flex justify-between border-b border-white/10 pb-1"><dt>{label}</dt><dd className="font-bold">{value}</dd></div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-4 underline">
                <Link to={`/admin/${area}`}>Ver proyectos</Link>
                <Link to={`/admin/solicitudes?area=${area}`}>Solicitudes recibidas: {requests.filter((r) => r.area === area).length}</Link>
              </div>
            </Panel>
          );
        })}
      </div>
      <p className="mt-4 text-gray-400">
        Fotografías: {projects.reduce((n, p) => n + p.photos.length, 0)}. Solicitudes nuevas: {fresh}. Solicitudes sin área (anteriores): {unassigned}.
      </p>
      {incomplete.length > 0 && (
        <Panel className="mt-6">
          <p className="text-amber-200">Publicados sin fotografías:</p>
          <ul className="mt-2">
            {incomplete.map((p) => (
              <li key={p.id}><Link className="underline" to={`/admin/proyectos/${p.id}`}>{p.title}</Link></li>
            ))}
          </ul>
        </Panel>
      )}
    </>
  );
}
