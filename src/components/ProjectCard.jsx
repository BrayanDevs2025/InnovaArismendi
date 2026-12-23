import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const { cover, category } = project;
  return (
    <Link
      to={`/construccion/proyecto/${project.slug}`}
      className="group flex flex-col bg-zinc-900 rounded-3xl overflow-hidden border border-orange-500/20 hover:border-orange-500 focus-visible:border-orange-500 transition"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-orange-500 to-amber-700">
        {cover?.thumbUrl && (
          <img
            src={cover.thumbUrl}
            alt={cover.alt_text || project.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        )}
        {project.featured && (
          <span className="absolute top-4 left-4 bg-orange-500 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
            Destacado
          </span>
        )}
        {project.photos.length > 1 && (
          <span className="absolute bottom-4 right-4 bg-black/70 rounded-full px-3 py-1 text-xs font-semibold">
            {project.photos.length} fotos
          </span>
        )}
      </div>

      <div className="p-6 sm:p-8 flex flex-col flex-1">
        <p className="text-xs uppercase tracking-widest text-orange-400 font-semibold">
          {[category?.name, project.location].filter(Boolean).join(" · ")}
        </p>
        <h3 className="mt-2 text-2xl font-bold group-hover:text-orange-400 transition break-words">
          {project.title}
        </h3>
        <p className="mt-3 text-gray-400 line-clamp-3">{project.description}</p>
        <p className="mt-auto pt-6 text-orange-400 font-semibold">Ver proyecto completo →</p>
      </div>
    </Link>
  );
}
