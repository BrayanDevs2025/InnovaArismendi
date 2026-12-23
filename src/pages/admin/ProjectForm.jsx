import { AREAS } from "../../lib/format";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import PhotoManager from "../../components/admin/PhotoManager";
import { Button, PageHeader, Panel, Status, inputClass } from "../../components/admin/ui";
import { useAsync } from "../../hooks/useAsync";
import { useFeedback } from "../../hooks/useFeedback";
import { PUBLICATION, WORK_STATUS } from "../../lib/format";
import { missingForPublish } from "../../lib/publish";
import { listCategories } from "../../services/categories";
import { toMessage } from "../../services/errors";
import { addPhoto, deletePhoto, reorderPhotos, replacePhoto, setCoverPhoto, updatePhoto } from "../../services/photos";
import { createProject, getProject, updateProject } from "../../services/projects";

export default function ProjectForm() {
  const { id } = useParams();
  // La clave reinicia el formulario al cambiar de proyecto.
  return <Loader key={id ?? "nuevo"} id={id} />;
}

function Loader({ id }) {
  const state = useAsync(async () => {
    const [categories, project] = await Promise.all([listCategories(), id ? getProject(id) : null]);
    if (id && !project) throw new Error("El proyecto no existe.");
    return { categories, project };
  }, id);
  const [revision, setRevision] = useState(0);
  const refresh = () => {
    state.reload();
    setRevision((r) => r + 1);
  };

  return (
    <Status state={state}>
      {state.data && !state.loading && <Editor key={revision} {...state.data} onSaved={refresh} />}
    </Status>
  );
}

const EMPTY = {
  area: "", title: "", description: "", category_id: "", location: "", completed_on: "",
  work_status: "finalizado", publication: "borrador", featured: false,
  challenge: "", execution: "", highlights: [],
};

function Editor({ project, categories, onSaved }) {
  const navigate = useNavigate();
  const { notify, confirm } = useFeedback();
  const [params] = useSearchParams();
  const [values, setValues] = useState(() =>
    project
      ? Object.fromEntries(Object.keys(EMPTY).map((k) => [k, project[k] ?? EMPTY[k]]))
      : { ...EMPTY, area: params.get("area") in AREAS ? params.get("area") : "" },
  );
  const [items, setItems] = useState(() =>
    (project?.photos ?? []).map((p) => ({ key: p.id, id: p.id, preview: p.url, alt_text: p.alt_text, isCover: p.is_cover })),
  );
  const [dirty, setDirty] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  // Recuerda lo ya guardado para que un reintento no duplique el proyecto ni las fotos.
  const saved = useRef({ id: project?.id ?? null, photos: new Map((project?.photos ?? []).map((p) => [p.id, p])) });
  const previews = useRef(new Set());

  useEffect(() => {
    items.forEach((i) => i.preview?.startsWith("blob:") && previews.current.add(i.preview));
  }, [items]);
  useEffect(() => {
    const urls = previews.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const busy = progress !== "";
  const set = (field) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    setDirty(true);
  };
  const changeItems = (update) => {
    setItems(update);
    setDirty(true);
  };
  const setHighlights = (highlights) => {
    setValues((v) => ({ ...v, highlights }));
    setDirty(true);
  };

  async function savePhotos(projectId) {
    const known = saved.current.photos;
    const list = items.map((i) => ({ ...i }));
    const keep = new Set(list.map((i) => i.id).filter(Boolean));
    let leftovers = false;

    for (const photoId of [...known.keys()]) {
      if (keep.has(photoId)) continue;
      setProgress("Eliminando fotografías…");
      leftovers = (await deletePhoto(photoId)).failed || leftovers;
      known.delete(photoId);
    }

    const pending = list.filter((i) => i.file);
    for (const [n, item] of pending.entries()) {
      setProgress(`Subiendo fotografía ${n + 1} de ${pending.length}…`);
      if (item.id) {
        leftovers = (await replacePhoto({ id: item.id, project_id: projectId }, item.file)).failed || leftovers;
      } else {
        const row = await addPhoto(projectId, item.file, { alt_text: item.alt_text.trim(), sort_order: list.indexOf(item) + 1 });
        item.id = row.id;
        known.set(row.id, row);
      }
      setItems((current) => current.map((i) => (i.key === item.key ? { ...i, id: item.id, file: undefined } : i)));
    }

    setProgress("Ordenando galería…");
    for (const item of list) {
      const alt_text = item.alt_text.trim();
      if (known.get(item.id)?.alt_text !== alt_text) await updatePhoto(item.id, { alt_text });
    }
    if (list.length) {
      await reorderPhotos(list.map((i) => i.id));
      await setCoverPhoto((list.find((i) => i.isCover) ?? list[0]).id);
    }
    return leftovers;
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!values.area) return setError("Elige el área del proyecto.");
    if (values.title.trim().length < 3) return setError("El nombre debe tener al menos 3 caracteres.");
    if (values.publication === "publicado") {
      const missing = missingForPublish({ ...values, photoCount: items.length });
      if (missing.length) return setError(`Para publicar falta ${missing.join(", ")}. También puedes guardarlo como borrador.`);
    }

    const { publication, ...fields } = {
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      location: values.location.trim(),
      category_id: values.category_id || null,
      completed_on: values.completed_on || null,
      highlights: values.highlights.filter((h) => h.value.trim() || h.label.trim()),
    };

    try {
      setProgress("Guardando…");
      // Se publica al final, para no mostrar un proyecto a medio subir.
      const early = publication === "publicado" ? fields : { ...fields, publication };
      if (saved.current.id) await updateProject(saved.current.id, early);
      else saved.current.id = (await createProject({ ...early, publication: publication === "publicado" ? "borrador" : publication })).id;

      const leftovers = await savePhotos(saved.current.id);
      if (publication === "publicado") await updateProject(saved.current.id, { publication });

      setDirty(false);
      setProgress("");
      if (leftovers) notify("Guardado, pero quedaron archivos sin borrar. Límpialos en Fotografías.", "error");
      else notify(publication === "publicado" ? "Proyecto guardado y publicado." : "Proyecto guardado.");
      if (project) onSaved();
      else navigate(`/admin/proyectos/${saved.current.id}`, { replace: true });
    } catch (failure) {
      setProgress("");
      setError(`${toMessage(failure)} Lo que alcanzó a guardarse se conserva; pulsa Guardar para reintentar.`);
    }
  }

  async function leave() {
    if (dirty && !(await confirm({ title: "¿Salir sin guardar?", body: "Se perderán los cambios pendientes.", confirmLabel: "Salir" }))) return;
    navigate("/admin/proyectos");
  }

  const field = "grid gap-2 content-start";

  return (
    <form onSubmit={submit} noValidate>
      <PageHeader title={project ? "Editar proyecto" : "Nuevo proyecto"}>
        {project?.publication === "publicado" && (
          <Link to={`/${project.area}/proyecto/${project.slug}`} className="px-4 py-2 rounded-xl border border-white/20">Ver en la web</Link>
        )}
        <Button onClick={leave} disabled={busy}>Volver</Button>
      </PageHeader>

      <fieldset disabled={busy} className="grid gap-6 min-w-0">
        <Panel className="grid md:grid-cols-2 gap-5">
          <label className={`${field} md:col-span-2`}>
            Área del proyecto *
            <select required value={values.area} className={inputClass}
              onChange={(e) => { setValues((v) => ({ ...v, area: e.target.value, category_id: "" })); setDirty(true); }}>
              <option value="" disabled>Elige un área</option>
              {Object.entries(AREAS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className={`${field} md:col-span-2`}>
            Nombre del proyecto *
            <input value={values.title} onChange={set("title")} maxLength={120} className={inputClass} />
          </label>
          <label className={`${field} md:col-span-2`}>
            Descripción
            <textarea rows={4} maxLength={5000} value={values.description} onChange={set("description")} className={inputClass} />
          </label>
          <label className={field}>
            Categoría
            <select value={values.category_id} onChange={set("category_id")} className={inputClass}>
              <option value="">Sin categoría</option>
              {categories.filter((c) => c.area === values.area).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className={field}>
            Ubicación
            <input value={values.location} onChange={set("location")} maxLength={160} className={inputClass} />
          </label>
          <label className={field}>
            Fecha de realización
            <input type="date" value={values.completed_on} onChange={set("completed_on")} className={inputClass} />
          </label>
          <label className={field}>
            Estado del proyecto
            <select value={values.work_status} onChange={set("work_status")} className={inputClass}>
              {Object.entries(WORK_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className={field}>
            Publicación
            <select value={values.publication} onChange={set("publication")} className={inputClass}>
              {Object.entries(PUBLICATION).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-3 md:mt-8">
            <input type="checkbox" checked={values.featured} onChange={set("featured")} className="w-5 h-5 accent-orange-500" />
            Destacar (aparece primero)
          </label>
        </Panel>

        <Panel>
          <h2 className="text-xl font-bold text-orange-400 mb-4">Fotografías</h2>
          <PhotoManager items={items} onChange={changeItems} disabled={busy} />
        </Panel>

        <Panel>
          <details open={Boolean(values.challenge || values.execution || values.highlights.length)}>
            <summary className="cursor-pointer text-xl font-bold text-orange-400">Detalles adicionales (opcional)</summary>
            <div className="mt-5 grid md:grid-cols-2 gap-5">
              <label className={field}>
                Desafío
                <textarea rows={4} maxLength={3000} value={values.challenge} onChange={set("challenge")} className={inputClass} />
              </label>
              <label className={field}>
                Ejecución
                <textarea rows={4} maxLength={3000} value={values.execution} onChange={set("execution")} className={inputClass} />
              </label>
            </div>
            <h3 className="mt-6 font-bold">Cifras del resultado</h3>
            {values.highlights.map((h, i) => (
              <div key={i} className="mt-3 flex flex-col sm:flex-row gap-3">
                {[["value", "Cifra (ej. 180 m²)"], ["label", "Qué representa"]].map(([key, placeholder]) => (
                  <input
                    key={key}
                    aria-label={placeholder}
                    placeholder={placeholder}
                    value={h[key]}
                    maxLength={60}
                    onChange={(e) => setHighlights(values.highlights.map((x, n) => (n === i ? { ...x, [key]: e.target.value } : x)))}
                    className={inputClass}
                  />
                ))}
                <Button variant="danger" onClick={() => setHighlights(values.highlights.filter((_, n) => n !== i))}>Quitar</Button>
              </div>
            ))}
            {values.highlights.length < 6 && (
              <Button className="mt-3" onClick={() => setHighlights([...values.highlights, { value: "", label: "" }])}>+ Agregar cifra</Button>
            )}
          </details>
        </Panel>
      </fieldset>

      <div className="sticky bottom-0 mt-6 py-4 bg-black/95 flex flex-wrap items-center gap-4">
        <Button type="submit" variant="primary" className="px-8 py-4" disabled={busy}>{busy ? "Guardando…" : "Guardar proyecto"}</Button>
        {progress && <p role="status" className="text-orange-300">{progress}</p>}
        {error && <p role="alert" className="text-red-300">{error}</p>}
        {!busy && dirty && !error && <p className="text-gray-500 text-sm">Cambios sin guardar</p>}
      </div>
    </form>
  );
}
