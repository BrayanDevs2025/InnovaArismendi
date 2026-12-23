/** Requisitos mínimos para que un proyecto se vea bien en la web. */
export function missingForPublish({ description, category_id, photoCount }) {
  return [
    !description?.trim() && "una descripción",
    !category_id && "una categoría",
    !photoCount && "al menos una fotografía",
  ].filter(Boolean);
}
