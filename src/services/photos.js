import { db } from "../lib/supabase";
import { PHOTO_BUCKET } from "../config/env";
import { optimizeImage } from "../lib/images";
import { unwrap } from "./errors";

const bucket = () => db().storage.from(PHOTO_BUCKET);
const extension = (blob) => (blob.type === "image/webp" ? "webp" : "jpg");

/** Añade a cada foto sus URLs firmadas (válidas 1 hora). */
export async function withUrls(photos) {
  if (!photos.length) return photos;
  const paths = [...new Set(photos.flatMap((p) => [p.storage_path, p.thumb_path]))];
  const signed = unwrap(await bucket().createSignedUrls(paths, 3600));
  const urls = new Map(signed.map((item) => [item.path, item.signedUrl]));
  return photos.map((p) => ({ ...p, url: urls.get(p.storage_path), thumbUrl: urls.get(p.thumb_path) }));
}

/** Borra archivos que ya nadie usa. Si falla, quedan como huérfanos y se limpian desde el panel. */
export async function removeFiles(paths) {
  if (!paths?.length) return { failed: false };
  const { error } = await bucket().remove(paths);
  return { failed: Boolean(error) };
}

async function uploadFiles(projectId, file) {
  const { full, thumb } = await optimizeImage(file);
  const id = crypto.randomUUID();
  const storage_path = `projects/${projectId}/${id}.${extension(full.blob)}`;
  const thumb_path = `projects/${projectId}/${id}_thumb.${extension(thumb.blob)}`;
  const options = (blob) => ({ contentType: blob.type, cacheControl: "3600", upsert: false });

  unwrap(await bucket().upload(storage_path, full.blob, options(full.blob)));
  try {
    unwrap(await bucket().upload(thumb_path, thumb.blob, options(thumb.blob)));
  } catch (error) {
    await removeFiles([storage_path]);
    throw error;
  }
  return { storage_path, thumb_path, width: full.width, height: full.height };
}

export async function addPhoto(projectId, file, { alt_text = "", sort_order = 0 } = {}) {
  const files = await uploadFiles(projectId, file);
  const result = await db()
    .from("project_photos")
    .insert({ project_id: projectId, alt_text, sort_order, ...files })
    .select()
    .single();
  if (result.error) {
    await removeFiles([files.storage_path, files.thumb_path]);
    throw result.error;
  }
  return result.data;
}

export async function replacePhoto(photo, file) {
  const files = await uploadFiles(photo.project_id, file);
  const result = await db().rpc("replace_photo", {
    p_id: photo.id,
    p_storage_path: files.storage_path,
    p_thumb_path: files.thumb_path,
    p_width: files.width,
    p_height: files.height,
  });
  if (result.error) {
    await removeFiles([files.storage_path, files.thumb_path]);
    throw result.error;
  }
  return removeFiles(result.data);
}

export async function updatePhoto(id, changes) {
  unwrap(await db().from("project_photos").update(changes).eq("id", id).select().single());
}

export async function deletePhoto(id) {
  return removeFiles(unwrap(await db().rpc("delete_photo", { p_id: id })));
}

export async function setCoverPhoto(id) {
  unwrap(await db().rpc("set_cover_photo", { p_photo_id: id }));
}

export async function reorderPhotos(ids) {
  unwrap(await db().rpc("reorder_photos", { p_ids: ids }));
}

export async function listAllPhotos() {
  const rows = unwrap(
    await db()
      .from("project_photos")
      .select("*, project:projects(id,title,publication)")
      .order("created_at", { ascending: false }),
  );
  return withUrls(rows);
}

export async function listOrphanFiles() {
  return unwrap(await db().rpc("list_orphan_files")).map((row) => row.path);
}
