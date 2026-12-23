import { db } from "../lib/supabase";
import { sortPhotos } from "../lib/format";
import { unwrap } from "./errors";
import { removeFiles, withUrls } from "./photos";

const SELECT = "*, category:categories(id,name), photos:project_photos(*)";

const ordered = (query) =>
  query
    .order("featured", { ascending: false })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

/** Deja en cada proyecto sus fotos ordenadas y la portada con URL firmada. */
async function withCovers(projects) {
  const sorted = projects.map((p) => ({ ...p, photos: sortPhotos(p.photos) }));
  const covers = await withUrls(sorted.map((p) => p.photos[0]).filter(Boolean));
  const byId = new Map(covers.map((c) => [c.id, c]));
  return sorted.map((p) => ({ ...p, cover: byId.get(p.photos[0]?.id) ?? null }));
}

// El filtro por "publicado" es explícito para que un administrador con sesión
// vea en la web pública exactamente lo mismo que un visitante.
export async function listPublishedProjects(area) {
  const query = db().from("projects").select(SELECT).eq("publication", "publicado").eq("area", area);
  return withCovers(unwrap(await ordered(query)));
}

export async function getPublishedProject(slug, area) {
  const project = unwrap(
    await db().from("projects").select(SELECT).eq("publication", "publicado").eq("slug", slug).eq("area", area).maybeSingle(),
  );
  if (!project) return null;
  return { ...project, photos: await withUrls(sortPhotos(project.photos)) };
}

export async function listAllProjects() {
  return withCovers(unwrap(await ordered(db().from("projects").select(SELECT))));
}

export async function getProject(id) {
  const project = unwrap(await db().from("projects").select(SELECT).eq("id", id).maybeSingle());
  if (!project) return null;
  return { ...project, photos: await withUrls(sortPhotos(project.photos)) };
}

export async function createProject(values) {
  return unwrap(await db().from("projects").insert(values).select().single());
}

export async function updateProject(id, changes) {
  return unwrap(await db().from("projects").update(changes).eq("id", id).select().single());
}

export async function duplicateProject(id) {
  return unwrap(await db().rpc("duplicate_project", { p_id: id }));
}

export async function deleteProject(id) {
  return removeFiles(unwrap(await db().rpc("delete_project", { p_id: id })));
}

export async function reorderProjects(ids) {
  unwrap(await db().rpc("reorder_projects", { p_ids: ids }));
}
