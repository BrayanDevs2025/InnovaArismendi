export const WORK_STATUS = {
  planificado: "Planificado",
  en_ejecucion: "En ejecución",
  finalizado: "Finalizado",
};

export const AREAS = {
  construccion: "Construcción",
  tecnologia: "Tecnología",
};

export const PUBLICATION = {
  borrador: "Borrador",
  publicado: "Publicado",
  archivado: "Archivado",
};

export const REQUEST_KIND = {
  cotizacion: "Cotización",
  visita: "Visita",
  asesoria: "Asesoría",
  reunion: "Reunión",
};

export function formatDate(value) {
  if (!value) return "";
  // Se añade la hora para que la fecha no retroceda un día por la zona horaria.
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  return date.toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });
}

export function whatsappUrl(number, text) {
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function sortPhotos(photos = []) {
  return [...photos].sort(
    (a, b) => b.is_cover - a.is_cover || a.sort_order - b.sort_order || a.created_at.localeCompare(b.created_at),
  );
}
