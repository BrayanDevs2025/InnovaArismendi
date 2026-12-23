import { AREAS } from "../../lib/format";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button, PageHeader, Panel, Status, inputClass } from "../../components/admin/ui";
import { useAction } from "../../hooks/useAction";
import { useAsync } from "../../hooks/useAsync";
import { useFeedback } from "../../hooks/useFeedback";
import { PUBLICATION, WORK_STATUS } from "../../lib/format";
import { missingForPublish } from "../../lib/publish";
import { listCategories } from "../../services/categories";
import { deleteProject, duplicateProject, listAllProjects, reorderProjects, updateProject } from "../../services/projects";

const load = async () => {
  const [projects, categories] = await Promise.all([listAllProjects(), listCategories()]);
  return { projects, categories };
};

export default function Projects({ area }) {
  const state = useAsync(load);
  return (
    <>
      <PageHeader title={area ? `Proyectos de ${AREAS[area]}` : "Proyectos"}>
        <Link to={`/admin/proyectos/nuevo${area ? `?area=${area}` : ""}`} className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-xl font-bold">+ Nuevo proyecto</Link>
      </PageHeader>
      <Status state={state}>{state.data && (
        <List reload={state.reload}
          projects={state.data.projects.filter((p) => !area || p.area === area)}
          categories={state.data.categories.filter((c) => !area || c.area === area)} />
      )}</Status>
    </>
  );
}

const area_ = (c) => `${AREAS[c.area]}: `;

function List({ projects, categories, reload }) {
  const [params, setParams] = useSearchParams();
  const { confirm, notify } = useFeedback();
  const { run, busy } = useAction(reload);
  const navigate = useNavigate();

  // El texto de búsqueda vive en estado local para no perder letras al escribir rápido.
  const [q, setQ] = useState("");
  const filters = {
    q,
    categoria: params.get("categoria") ?? "",
    publicacion: params.get("publicacion") ?? "",
    estado: params.get("estado") ?? "",
  };
  const filtering = Object.values(filters).some(Boolean);
  const setFilter = (key) => (event) => {
    const next = new URLSearchParams(params);
    if (event.target.value) next.set(key, event.target.value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const normalize = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const visible = projects.filter(
    (p) =>
      normalize(p.title).includes(normalize(filters.q)) &&
      (!filters.categoria || p.category_id === filters.categoria) &&
      (!filters.publicacion || p.publication === filters.publicacion) &&
      (!filters.estado || p.work_status === filters.estado),
  );

  const canMove = (index, step) => !filtering && projects[index + step]?.featured === projects[index].featured;
  const move = (index, step) => {
    const ids = projects.map((p) => p.id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    run(() => reorderProjects(ids));
  };

  function publish(project) {
    const missing = missingForPublish({ ...project, photoCount: project.photos.length });
    if (missing.length) return notify(`Para publicar falta ${missing.join(", ")}.`, "error");
    return run(() => updateProject(project.id, { publication: "publicado" }), "Proyecto publicado.");
  }

  async function duplicate(project) {
    await run(async () => {
      const id = await duplicateProject(project.id);
      navigate(`/admin/proyectos/${id}`);
    }, "Copia creada como borrador.");
  }

  async function remove(project) {
    const ok = await confirm({
      title: `¿Eliminar "${project.title}"?`,
      body: "Se borrarán el proyecto y sus fotografías (las que use otro proyecto se conservan). No se puede deshacer. Si solo quieres ocultarlo, archívalo.",
      confirmLabel: "Eliminar definitivamente",
    });
    if (ok) await run(() => deleteProject(project.id), "Proyecto eliminado.");
  }

  return (
    <>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
        <input type="search" aria-label="Buscar por nombre" placeholder="Buscar por nombre…" value={filters.q} onChange={(e) => setQ(e.target.value)} className={inputClass} />
        <select aria-label="Filtrar por categoría" value={filters.categoria} onChange={setFilter("categoria")} className={inputClass}>
          <option value="">Todas las categorías</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{area_(c)}{c.name}</option>)}
        </select>
        <select aria-label="Filtrar por publicación" value={filters.publicacion} onChange={setFilter("publicacion")} className={inputClass}>
          <option value="">Toda publicación</option>
          {Object.entries(PUBLICATION).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select aria-label="Filtrar por estado de obra" value={filters.estado} onChange={setFilter("estado")} className={inputClass}>
          <option value="">Todo estado de obra</option>
          {Object.entries(WORK_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {filtering && <p className="mb-4 text-sm text-gray-500">Quita los filtros para cambiar el orden.</p>}

      {!visible.length && <Panel>{projects.length ? "Ningún proyecto coincide." : "Aún no hay proyectos. Crea el primero."}</Panel>}

      <ul className="grid gap-4">
        {visible.map((project) => {
          const index = projects.indexOf(project);
          const published = project.publication === "publicado";
          const archived = project.publication === "archivado";
          return (
            <li key={project.id} data-project={project.title} className="bg-zinc-900 border border-orange-500/20 rounded-3xl p-4 flex flex-col md:flex-row gap-4">
              <div className="md:w-44 aspect-[4/3] shrink-0 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-500 to-amber-700">
                {project.cover && <img src={project.cover.thumbUrl} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold break-words">{project.title}</h2>
                <p className="text-sm text-gray-400">
                  {[AREAS[project.area], project.category?.name ?? "Sin categoría", project.location, `${project.photos.length} ${project.photos.length === 1 ? "foto" : "fotos"}`].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-2 flex flex-wrap gap-2 text-xs font-bold uppercase">
                  <span className={`px-3 py-1 rounded-full ${published ? "bg-emerald-600/30 text-emerald-300" : "bg-white/10 text-gray-300"}`}>{PUBLICATION[project.publication]}</span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300">{WORK_STATUS[project.work_status]}</span>
                  {project.featured && <span className="px-3 py-1 rounded-full bg-orange-500">Destacado</span>}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  <Link to={`/admin/proyectos/${project.id}`} className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold">Editar</Link>
                  {published && <Link to={`/${project.area}/proyecto/${project.slug}`} className="px-4 py-2 rounded-xl border border-white/20">Ver</Link>}
                  {published ? (
                    <Button disabled={busy} onClick={() => run(() => updateProject(project.id, { publication: "borrador" }), "Proyecto despublicado.")}>Despublicar</Button>
                  ) : (
                    <Button disabled={busy} onClick={() => publish(project)}>Publicar</Button>
                  )}
                  <Button disabled={busy} onClick={() => run(() => updateProject(project.id, { featured: !project.featured }), project.featured ? "Ya no está destacado." : "Proyecto destacado.")}>
                    {project.featured ? "No destacar" : "Destacar"}
                  </Button>
                  <Button disabled={busy} onClick={() => run(() => updateProject(project.id, { publication: archived ? "borrador" : "archivado" }), archived ? "Restaurado como borrador." : "Proyecto archivado.")}>
                    {archived ? "Restaurar" : "Archivar"}
                  </Button>
                  <Button disabled={busy} onClick={() => duplicate(project)}>Duplicar</Button>
                  <Button disabled={busy || !canMove(index, -1)} onClick={() => move(index, -1)} aria-label={`Subir ${project.title}`}>↑</Button>
                  <Button disabled={busy || !canMove(index, 1)} onClick={() => move(index, 1)} aria-label={`Bajar ${project.title}`}>↓</Button>
                  <Button variant="danger" disabled={busy} onClick={() => remove(project)}>Eliminar</Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
