import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/** Protege las rutas en la interfaz. La protección real está en las políticas RLS. */
export default function RequireAdmin() {
  const { isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p role="status" className="min-h-screen bg-black text-gray-400 p-8">Verificando sesión…</p>;
  if (!isAdmin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
