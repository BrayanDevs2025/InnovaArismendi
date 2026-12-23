import { useCallback, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Lightbox from "../components/Lightbox";
import WhatsAppButton from "../components/WhatsAppButton";
import { useAsync } from "../hooks/useAsync";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSettings } from "../hooks/useSettings";
import { WORK_STATUS, formatDate, whatsappUrl } from "../lib/format";
import { isSupabaseConfigured } from "../lib/supabase";
import { getPublishedProject } from "../services/projects";

const useArea = () => (useLocation().pathname.startsWith("/tecnologia/") ? "tecnologia" : "construccion");

function Shell({ children }) {
  const area = useArea();
  return (
    <div className={`bg-black text-white min-h-screen ${area === "tecnologia" ? "theme-tech" : ""}`}>
      <WhatsAppButton area={area} />
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-12 sm:py-20">
        <Link to={`/${area}#proyectos`} className="text-orange-400 hover:text-orange-300">
          ← Volver a {area === "tecnologia" ? "Tecnología" : "Construcción"}
        </Link>
        {children}
      </section>
    </div>
  );
}

function Fact({ label, value }) {
  if (!value) return null;
  return (
    <div className="bg-zinc-900 border border-orange-500/20 rounded-2xl px-5 py-4">
      <dt className="text-xs uppercase tracking-widest text-orange-400">{label}</dt>
      <dd className="mt-1 font-semibold break-words">{value}</dd>
    </div>
  );
}

function Detail({ project }) {
  const { whatsapp } = useSettings();
  const area = useArea();
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const [cover, ...rest] = project.photos;
  const highlights = project.highlights.filter((h) => h.value || h.label);
  const label = (photo, i) => photo.alt_text || `${project.title}, fotografía ${i + 1}`;

  return (
    <Shell>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mt-6 break-words">{project.title}</h1>
      <p className="mt-6 text-lg sm:text-xl text-gray-300 whitespace-pre-line">{project.description}</p>

      {cover && (
        <button
          type="button"
          onClick={() => setOpen(0)}
          aria-label="Ampliar fotografía principal"
          className="mt-10 block w-full overflow-hidden rounded-3xl border border-orange-500/20 hover:border-orange-500 transition cursor-zoom-in"
        >
          <img src={cover.url} alt={label(cover, 0)} className="w-full aspect-[4/3] md:aspect-video object-cover" />
        </button>
      )}

      <dl className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Fact label="Categoría" value={project.category?.name} />
        <Fact label="Ubicación" value={project.location} />
        <Fact label="Fecha" value={formatDate(project.completed_on)} />
        <Fact label="Estado" value={WORK_STATUS[project.work_status]} />
      </dl>

      {rest.length > 0 && (
        <>
          <h2 className="text-3xl font-bold text-orange-400 mt-16">Galería</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 mt-8">
            {rest.map((photo, i) => (
              <figure key={photo.id}>
                <button
                  type="button"
                  onClick={() => setOpen(i + 1)}
                  className="group block w-full overflow-hidden rounded-2xl border border-orange-500/20 hover:border-orange-500 transition cursor-zoom-in"
                >
                  <img
                    src={photo.thumbUrl}
                    alt={label(photo, i + 1)}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition duration-500"
                  />
                </button>
                {photo.alt_text && <figcaption className="mt-2 text-sm text-gray-400">{photo.alt_text}</figcaption>}
              </figure>
            ))}
          </div>
        </>
      )}

      {(project.challenge || project.execution) && (
        <div className="mt-16 grid md:grid-cols-2 gap-10">
          {[["Desafío", project.challenge], ["Ejecución", project.execution]].map(
            ([heading, text]) =>
              text && (
                <div key={heading}>
                  <h2 className="text-3xl font-bold text-orange-400">{heading}</h2>
                  <p className="mt-4 text-gray-300 whitespace-pre-line">{text}</p>
                </div>
              ),
          )}
        </div>
      )}

      {highlights.length > 0 && (
        <div className="mt-16 bg-zinc-900 border border-orange-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-orange-400">Resultado final</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
            {highlights.map((item, i) => (
              <div key={i}>
                <p className="text-4xl sm:text-5xl font-black text-orange-400 break-words">{item.value}</p>
                <p className="mt-2 text-gray-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-16 flex flex-wrap justify-center gap-4">
        <Link
          to={`/contacto?tipo=cotizacion&area=${area}&proyecto=${encodeURIComponent(project.title)}`}
          className="bg-orange-500 hover:bg-orange-600 px-10 py-5 rounded-xl font-bold text-center"
        >
          Solicitar un proyecto similar
        </Link>
        {whatsapp && (
          <a
            href={whatsappUrl(whatsapp, `Hola, quiero un proyecto similar a "${project.title}".`)}
            target="_blank"
            rel="noreferrer"
            className="border border-orange-500 hover:bg-orange-500/10 px-10 py-5 rounded-xl font-bold text-center"
          >
            Preguntar por WhatsApp
          </a>
        )}
      </div>

      {open !== null && (
        <Lightbox photos={project.photos} index={open} title={project.title} onChange={setOpen} onClose={close} />
      )}
    </Shell>
  );
}

function Loader({ slug }) {
  const area = useArea();
  const { data, error, loading, reload } = useAsync(() => getPublishedProject(slug, area), `${area}/${slug}`);
  useDocumentTitle(data?.title ?? "Proyecto");

  if (error) {
    return (
      <Shell>
        <p className="mt-10 text-gray-300">No pudimos cargar el proyecto. {error}</p>
        <button type="button" onClick={reload} className="mt-6 bg-orange-500 px-6 py-3 rounded-xl font-bold">
          Reintentar
        </button>
      </Shell>
    );
  }
  if (loading && !data) {
    return (
      <Shell>
        <div aria-busy="true" aria-label="Cargando proyecto" className="mt-10 h-96 rounded-3xl bg-zinc-900 animate-pulse" />
      </Shell>
    );
  }
  return data ? <Detail project={data} /> : <NotAvailable />;
}

function NotAvailable() {
  return (
    <Shell>
      <h1 className="mt-8 text-4xl font-black">Proyecto no disponible</h1>
      <p className="mt-4 text-gray-400">Este proyecto no existe o ya no está publicado.</p>
    </Shell>
  );
}

export default function ProyectoDetalle() {
  const { slug } = useParams();
  const area = useArea();
  return isSupabaseConfigured ? <Loader key={`${area}/${slug}`} slug={slug} /> : <NotAvailable />;
}
