import { AREAS } from "../../lib/format";
import { useState } from "react";
import { Button, PageHeader, Panel, Status, inputClass } from "../../components/admin/ui";
import { useAction } from "../../hooks/useAction";
import { useAsync } from "../../hooks/useAsync";
import { useFeedback } from "../../hooks/useFeedback";
import { createCategory, deleteCategory, listCategories, updateCategory } from "../../services/categories";
import { listAllProjects } from "../../services/projects";

const load = async () => {
  const [categories, projects] = await Promise.all([listCategories(), listAllProjects()]);
  return { categories, projects };
};

export default function Categories() {
  const state = useAsync(load);
  return (
    <>
      <PageHeader title="Categorías" />
      <Status state={state}>{state.data && <List {...state.data} reload={state.reload} />}</Status>
    </>
  );
}

function List({ categories: all, projects, reload }) {
  const [area, setArea] = useState("construccion");
  const categories = all.filter((c) => c.area === area);
  const [name, setName] = useState("");
  const { run, busy } = useAction(reload);
  const { confirm } = useFeedback();

  function add(event) {
    event.preventDefault();
    if (name.trim().length < 2) return;
    run(async () => {
      await createCategory(name, Math.max(0, ...categories.map((c) => c.sort_order)) + 1, area);
      setName("");
    }, "Categoría creada.");
  }

  const move = (index, step) => {
    const next = [...categories];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    run(async () => {
      for (const [i, c] of next.entries()) if (c.sort_order !== i + 1) await updateCategory(c.id, { sort_order: i + 1 });
    });
  };

  async function remove(category) {
    if (await confirm({ title: `¿Eliminar "${category.name}"?`, confirmLabel: "Eliminar" }))
      run(() => deleteCategory(category.id), "Categoría eliminada.");
  }

  return (
    <Panel className="max-w-3xl">
      <div className="flex gap-2 mb-4">
        {Object.entries(AREAS).map(([k, v]) => (
          <Button key={k} variant={area === k ? "primary" : undefined} aria-pressed={area === k} onClick={() => setArea(k)}>{v}</Button>
        ))}
      </div>
      <form onSubmit={add} className="flex gap-3">
        <input aria-label="Nueva categoría" placeholder="Nueva categoría" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        <Button type="submit" variant="primary" disabled={busy || name.trim().length < 2}>Agregar</Button>
      </form>
      <ul className="mt-6 grid gap-3">
        {categories.map((category, index) => {
          const used = projects.filter((p) => p.category_id === category.id).length;
          return (
            <Row
              key={`${category.id}-${category.name}`}
              category={category}
              used={used}
              busy={busy}
              first={index === 0}
              last={index === categories.length - 1}
              onRename={(value) => run(() => updateCategory(category.id, { name: value }), "Categoría actualizada.")}
              onMove={(step) => move(index, step)}
              onRemove={() => remove(category)}
            />
          );
        })}
      </ul>
    </Panel>
  );
}

function Row({ category, used, busy, first, last, onRename, onMove, onRemove }) {
  const [value, setValue] = useState(category.name);
  return (
    <li data-category={category.name} className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
      <input aria-label={`Nombre de ${category.name}`} value={value} maxLength={60} onChange={(e) => setValue(e.target.value)} className={`${inputClass} flex-1 min-w-40`} />
      <span className="text-sm text-gray-500 w-24">{used} proyecto(s)</span>
      <Button disabled={busy || value.trim() === category.name || value.trim().length < 2} onClick={() => onRename(value.trim())}>Guardar</Button>
      <Button disabled={busy || first} onClick={() => onMove(-1)} aria-label="Subir">↑</Button>
      <Button disabled={busy || last} onClick={() => onMove(1)} aria-label="Bajar">↓</Button>
      <Button variant="danger" disabled={busy || used > 0} title={used ? "Cambia primero la categoría de sus proyectos" : undefined} onClick={onRemove}>Eliminar</Button>
    </li>
  );
}
