import { ACCEPTED_TYPES, MAX_SOURCE_BYTES } from "../config/env";

export function validateImage(file) {
  if (!ACCEPTED_TYPES.includes(file.type)) return `"${file.name}": solo se admiten JPG, PNG o WebP.`;
  if (file.size > MAX_SOURCE_BYTES) return `"${file.name}": supera el máximo de 15 MB.`;
  return null;
}

async function decode(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`No se pudo leer "${file.name}". El archivo puede estar dañado.`);
  }
}

function toBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

async function render(bitmap, maxSide, quality) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  context.fillStyle = "#000";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  let blob = await toBlob(canvas, "image/webp", quality);
  // Algunos navegadores no generan WebP y devuelven PNG: en ese caso se usa JPEG.
  if (blob?.type !== "image/webp") blob = await toBlob(canvas, "image/jpeg", quality);
  if (!blob) throw new Error("El navegador no pudo procesar la imagen.");
  return { blob, width: canvas.width, height: canvas.height };
}

/** Genera la versión grande y la miniatura. Al recodificar también se eliminan los metadatos (GPS). */
export async function optimizeImage(file) {
  const bitmap = await decode(file);
  try {
    const full = await render(bitmap, 2000, 0.82);
    const thumb = await render(bitmap, 800, 0.78);
    return { full, thumb };
  } finally {
    bitmap.close();
  }
}
