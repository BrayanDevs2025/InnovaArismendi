import { Link } from "react-router-dom";
import { useAsync } from "../hooks/useAsync";
import { isSupabaseConfigured } from "../lib/supabase";
import { listPublishedProjects } from "../services/projects";

const load = async () => (isSupabaseConfigured ? listPublishedProjects("tecnologia") : []);

/** Proyectos tecnológicos publicados. Mientras no haya ninguno se muestra el contenido original. */
export default function TechPortfolio({ children }) {
  const { data, loading, error, reload } = useAsync(load);

  if (loading && !data) return <p role="status" className="mt-20 text-center text-gray-400">Cargando proyectos…</p>;
  if (error) {
    return (
      <p role="alert" className="mt-20 text-center text-gray-400">
        No pudimos cargar los proyectos. <button type="button" onClick={reload} className="text-cyan-400 underline">Reintentar</button>
      </p>
    );
  }
  if (!data?.length) return children;

  return (
    <ul className="mt-20 grid lg:grid-cols-2 gap-8">
      {data.map((p) => (
        <li key={p.id}>
          <Link to={`/tecnologia/proyecto/${p.slug}`} className="group block h-full rounded-2xl border border-cyan-500/30 hover:border-cyan-400 focus-visible:border-cyan-400 bg-zinc-950 p-4 transition">
            <div className="aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700">
              {p.cover?.thumbUrl && <img src={p.cover.thumbUrl} alt={p.cover.alt_text || p.title} loading="lazy" className="h-full w-full object-cover" />}
            </div>
            <h3 className="mt-5 text-2xl font-bold break-words group-hover:text-cyan-400">{p.title}</h3>
            <p className="mt-2 text-gray-400 line-clamp-3">{p.description}</p>
            {p.category && <p className="mt-4 inline-block rounded-md bg-cyan-500/15 px-3 py-1 text-sm text-cyan-300">{p.category.name}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
