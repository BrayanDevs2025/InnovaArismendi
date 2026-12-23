import { useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { useSettings } from "../hooks/useSettings";
import { isSupabaseConfigured } from "../lib/supabase";
import { listPublishedProjects } from "../services/projects";
import ProjectCard from "./ProjectCard";

function Message({ children }) {
  return (
    <div className="mt-16 mx-auto max-w-xl text-center bg-zinc-900 border border-orange-500/20 rounded-3xl p-10 text-gray-300">
      {children}
    </div>
  );
}

const loadProjects = () => listPublishedProjects("construccion");

function Grid() {
  const { data: projects, error, loading, reload } = useAsync(loadProjects);
  const [category, setCategory] = useState("");

  if (error) {
    return (
      <Message>
        <p>No pudimos cargar los proyectos.</p>
        <p className="mt-2 text-sm text-gray-500">{error}</p>
        <button type="button" onClick={reload} className="mt-6 bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-bold">
          Reintentar
        </button>
      </Message>
    );
  }

  if (loading && !projects) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16" aria-busy="true" aria-label="Cargando proyectos">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-96 rounded-3xl bg-zinc-900 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!projects.length) {
    return <Message>Muy pronto publicaremos aquí nuestros proyectos.</Message>;
  }

  const categories = [...new Set(projects.map((p) => p.category?.name).filter(Boolean))];
  const visible = category ? projects.filter((p) => p.category?.name === category) : projects;

  return (
    <>
      {categories.length > 1 && (
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["", ...categories].map((name) => (
            <button
              key={name || "todas"}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`px-5 py-2 rounded-full border text-sm font-semibold transition ${
                category === name
                  ? "bg-orange-500 border-orange-500"
                  : "border-orange-500/30 text-gray-300 hover:border-orange-500"
              }`}
            >
              {name || "Todos"}
            </button>
          ))}
        </div>
      )}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}

export default function PortfolioSection() {
  const { settings } = useSettings();
  return (
    <section id="proyectos" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <h2 className="text-4xl sm:text-5xl font-black text-center">
          {settings?.portfolio_title || "PROYECTOS REALIZADOS"}
        </h2>
        <div className="w-32 h-1 bg-orange-500 mx-auto mt-6 rounded-full" />
        {settings?.portfolio_subtitle && (
          <p className="mt-8 text-center text-xl text-gray-400 max-w-3xl mx-auto">{settings.portfolio_subtitle}</p>
        )}
        {isSupabaseConfigured ? <Grid /> : <Message>El portafolio aún no está conectado. Vuelve pronto.</Message>}
      </div>
    </section>
  );
}
