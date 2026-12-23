import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useFeedback } from "../../hooks/useFeedback";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { signOut } from "../../services/auth";
import { toMessage } from "../../services/errors";

const LINKS = [
  ["/admin", "Dashboard"],
  ["/admin/construccion", "Construcción"],
  ["/admin/tecnologia", "Tecnología"],
  ["/admin/proyectos", "Proyectos"],
  ["/admin/fotografias", "Fotografías"],
  ["/admin/categorias", "Categorías"],
  ["/admin/solicitudes", "Solicitudes"],
  ["/admin/configuracion", "Configuración"],
];

export default function AdminLayout() {
  const { user } = useAuth();
  const { notify } = useFeedback();
  useDocumentTitle("Administración");
  const exit = () => signOut().catch((e) => notify(toMessage(e), "error"));

  return (
    <div className="min-h-screen bg-black text-white lg:flex">
      <aside className="lg:w-64 lg:min-h-screen shrink-0 bg-zinc-950 border-b lg:border-b-0 lg:border-r border-orange-500/20 p-4 lg:p-6 flex flex-col gap-4">
        <div>
          <p className="font-black text-orange-400 text-lg leading-tight">TecnoSoluciones Integrales</p>
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Portafolio</p>
        </div>
        <nav aria-label="Administración" className="flex lg:flex-col gap-2 overflow-x-auto pb-1">
          {LINKS.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/admin"}
              className={({ isActive }) =>
                `whitespace-nowrap px-4 py-2 rounded-xl font-semibold ${isActive ? "bg-orange-500" : "text-gray-300 hover:bg-white/10"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="lg:mt-auto flex lg:flex-col flex-wrap gap-3 text-sm">
          <NavLink to="/construccion" className="text-orange-400 hover:underline">Ver Construcción →</NavLink>
          <NavLink to="/tecnologia" className="text-cyan-400 hover:underline">Ver Tecnología →</NavLink>
          <button type="button" onClick={exit} className="text-left text-gray-400 hover:text-white">Cerrar sesión</button>
          <span className="text-gray-600 break-all">{user?.email}</span>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-4 sm:p-8 pb-24">
        <Outlet />
      </main>
    </div>
  );
}
