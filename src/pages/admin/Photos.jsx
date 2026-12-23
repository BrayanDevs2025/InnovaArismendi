import { AREAS } from "../../lib/format";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FileButton } from "../../components/admin/PhotoManager";
import { Button, PageHeader, Panel, Status, inputClass } from "../../components/admin/ui";
import { useAction } from "../../hooks/useAction";
import { useAsync } from "../../hooks/useAsync";
import { useFeedback } from "../../hooks/useFeedback";
import { validateImage } from "../../lib/images";
import {
  addPhoto, deletePhoto, listAllPhotos, listOrphanFiles, removeFiles, replacePhoto, setCoverPhoto, updatePhoto,
} from "../../services/photos";
import { listAllProjects } from "../../services/projects";

const load = async () => {
  const [photos, projects, orphans] = await Promise.all([listAllPhotos(), listAllProjects(), listOrphanFiles()]);
  return { photos, projects, orphans };
};

export default function Photos() {
  const state = useAsync(load);
  return (
    <>
      <PageHeader title="Fotografías" />
      <Status state={state}>{state.data && <Gallery {...state.data} reload={state.reload} />}</Status>
    </>
  );
}

function Gallery({ photos, projects, orphans, reload }) {
  const [params, setParams] = useSearchParams();
  const selected = params.get("proyecto") ?? "";
  const { confirm, notify } = useFeedback();
  const { run, busy } = useAction(reload);
  const visible = selected ? photos.filter((p) => p.project_id === selected) : photos;
  const uses = photos.reduce((map, p) => map.set(p.storage_path, (map.get(p.storage_path) ?? 0) + 1), new Map());

  function valid(files) {
    const problem = files.map(validateImage).find(Boolean);
    if (problem) notify(problem, "error");
    return !problem && files.length > 0;
  }

  function upload(files) {
    if (!valid(files)) return;
    const start = visible.reduce((max, p) => Math.max(max, p.sort_order), 0);
    run(async () => {
      for (const [i, file] of files.entries()) await addPhoto(selected, file, { sort_order: start + i + 1 });
    }, `${files.length} fotografía(s) subida(s).`);
  }

  async function remove(photo) {
    const ok = await confirm({
      title: "¿Eliminar esta fotografía?",
      body: `Se quitará de "${photo.project.title}".`,
      confirmLabel: "Eliminar",
    });
    if (ok) run(() => deletePhoto(photo.id), "Fotografía eliminada.");
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <select
          aria-label="Proyecto"
          value={selected}
          onChange={(e) => setParams(e.target.value ? { proyecto: e.target.value } : {}, { replace: true })}
          className={`${inputClass} sm:max-w-sm`}
        >
          <option value="">Todos los proyectos</option>
          {projects.map((p) => <option key={p.id} value={p.id}>{AREAS[p.area]}: {p.title} ({p.photos.length})</option>)}
        </select>
        {selected ? (
          <FileButton multiple onFiles={upload} disabled={busy} className="bg-orange-500 border-orange-500 font-bold text-center py-3">
            {busy ? "Procesando…" : "+ Subir a este proyecto"}
          </FileButton>
        ) : (
          <p className="self-center text-sm text-gray-500">Elige un proyecto para subir fotografías.</p>
        )}
      </div>

      {!visible.length && <Panel>No hay fotografías.</Panel>}

      <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {visible.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            shared={uses.get(photo.storage_path) > 1}
            busy={busy}
            onSaveAlt={(alt_text) => run(() => updatePhoto(photo.id, { alt_text }), "Descripción guardada.")}
            onCover={() => run(() => setCoverPhoto(photo.id), "Portada actualizada.")}
            onReplace={(files) => valid(files) && run(() => replacePhoto(photo, files[0]), "Fotografía reemplazada.")}
            onRemove={() => remove(photo)}
          />
        ))}
      </ul>

      {orphans.length > 0 && (
        <Panel className="mt-8">
          <h2 className="text-xl font-bold text-orange-400">Archivos sin proyecto: {orphans.length}</h2>
          <p className="mt-2 text-gray-400">Quedaron en Storage por una subida o un borrado incompleto. Ningún proyecto los usa.</p>
          <Button variant="danger" className="mt-4" disabled={busy} onClick={() => run(() => removeFiles(orphans), "Archivos sin uso eliminados.")}>
            Eliminar archivos sin uso
          </Button>
        </Panel>
      )}
    </>
  );
}

function PhotoCard({ photo, shared, busy, onSaveAlt, onCover, onReplace, onRemove }) {
  const [alt, setAlt] = useState(photo.alt_text);
  return (
    <li className={`rounded-2xl overflow-hidden border bg-zinc-900 ${photo.is_cover ? "border-orange-500" : "border-white/10"}`}>
      <a href={photo.url} target="_blank" rel="noreferrer" title="Abrir en tamaño completo">
        <img src={photo.thumbUrl} alt={photo.alt_text || "Fotografía"} loading="lazy" className="w-full aspect-[4/3] object-cover" />
      </a>
      <div className="p-3 grid gap-3 text-sm">
        <p>
          <Link to={`/admin/proyectos/${photo.project_id}`} className="font-bold text-orange-400 hover:underline break-words">{photo.project.title}</Link>
          <span className="block text-gray-500">
            {[photo.is_cover && "Portada", shared && "Compartida con otro proyecto"].filter(Boolean).join(" · ")}
          </span>
        </p>
        <input aria-label="Descripción" placeholder="Descripción" maxLength={200} value={alt} onChange={(e) => setAlt(e.target.value)} className={inputClass} />
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy || alt.trim() === photo.alt_text} onClick={() => onSaveAlt(alt.trim())}>Guardar texto</Button>
          <Button disabled={busy || photo.is_cover} onClick={onCover}>Portada</Button>
          <FileButton onFiles={onReplace} disabled={busy}>Reemplazar</FileButton>
          <Button variant="danger" disabled={busy} onClick={onRemove}>Eliminar</Button>
        </div>
      </div>
    </li>
  );
}
