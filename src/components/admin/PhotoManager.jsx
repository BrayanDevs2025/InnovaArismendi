import { useState } from "react";
import { ACCEPTED_TYPES } from "../../config/env";
import { validateImage } from "../../lib/images";
import { Button, inputClass } from "./ui";

const ACCEPT = ACCEPTED_TYPES.join(",");

export function FileButton({ children, multiple, onFiles, disabled, className = "" }) {
  return (
    <label className={`inline-block cursor-pointer px-4 py-2 rounded-xl border border-white/20 hover:border-orange-500 focus-within:border-orange-500 ${disabled ? "opacity-40 pointer-events-none" : ""} ${className}`}>
      {children}
      <input
        type="file"
        accept={ACCEPT}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          onFiles([...event.target.files]);
          event.target.value = ""; // permite volver a elegir el mismo archivo
        }}
      />
    </label>
  );
}

/**
 * Edita la galería en memoria; los cambios se aplican al guardar el proyecto.
 * item: { key, id?, preview, alt_text, isCover, file? (pendiente de subir) }
 */
export default function PhotoManager({ items, onChange, disabled }) {
  const [errors, setErrors] = useState([]);

  const withCover = (list) =>
    list.length && !list.some((i) => i.isCover) ? list.map((i, n) => ({ ...i, isCover: n === 0 })) : list;

  function pick(files) {
    const problems = files.map(validateImage).filter(Boolean);
    const added = files
      .filter((file) => !validateImage(file))
      .map((file) => ({ key: crypto.randomUUID(), file, preview: URL.createObjectURL(file), alt_text: "", isCover: false }));
    setErrors(problems);
    onChange((list) => withCover([...list, ...added]));
  }

  function replace(key, [file]) {
    if (!file) return;
    const problem = validateImage(file);
    setErrors(problem ? [problem] : []);
    if (problem) return;
    const preview = URL.createObjectURL(file);
    onChange((list) => list.map((i) => (i.key === key ? { ...i, file, preview } : i)));
  }

  const patch = (key, changes) => onChange((list) => list.map((i) => (i.key === key ? { ...i, ...changes } : i)));
  const remove = (key) => onChange((list) => withCover(list.filter((i) => i.key !== key)));
  const cover = (key) => onChange((list) => list.map((i) => ({ ...i, isCover: i.key === key })));
  const move = (index, step) =>
    onChange((list) => {
      const next = [...list];
      [next[index], next[index + step]] = [next[index + step], next[index]];
      return next;
    });

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (!disabled) pick([...e.dataTransfer.files]);
        }}
        className="border-2 border-dashed border-orange-500/40 rounded-2xl p-6 text-center"
      >
        <FileButton multiple onFiles={pick} disabled={disabled} className="bg-orange-500 border-orange-500 font-bold">
          + Agregar fotografías
        </FileButton>
        <p className="mt-3 text-sm text-gray-400">
          Desde el celular o computador (también puedes arrastrarlas). JPG, PNG o WebP, hasta 15 MB.
        </p>
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="mt-3 text-sm text-red-300">
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}

      <ol className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <li key={item.key} className={`rounded-2xl overflow-hidden border bg-black ${item.isCover ? "border-orange-500" : "border-white/10"}`}>
            <div className="relative aspect-[4/3]">
              <img src={item.preview} alt={item.alt_text || `Vista previa ${index + 1}`} className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 bg-black/70 rounded-full px-3 py-1 text-xs font-bold">
                {index + 1}
                {item.isCover && " · Portada"}
                {item.file && " · Sin guardar"}
              </span>
            </div>
            <div className="p-3 grid gap-3 text-sm">
              <input
                aria-label={`Descripción de la fotografía ${index + 1}`}
                placeholder="Descripción (ej. Antes, Durante, Después)"
                maxLength={200}
                value={item.alt_text}
                onChange={(e) => patch(item.key, { alt_text: e.target.value })}
                disabled={disabled}
                className={inputClass}
              />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => move(index, -1)} disabled={disabled || index === 0} aria-label="Mover antes">←</Button>
                <Button onClick={() => move(index, 1)} disabled={disabled || index === items.length - 1} aria-label="Mover después">→</Button>
                <Button onClick={() => cover(item.key)} disabled={disabled || item.isCover}>Portada</Button>
                <FileButton onFiles={(files) => replace(item.key, files)} disabled={disabled}>Reemplazar</FileButton>
                <Button variant="danger" onClick={() => remove(item.key)} disabled={disabled}>Quitar</Button>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
