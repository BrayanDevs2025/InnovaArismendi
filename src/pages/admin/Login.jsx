import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Button, inputClass } from "../../components/admin/ui";
import { useAuth } from "../../hooks/useAuth";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { isSupabaseConfigured } from "../../lib/supabase";
import { signIn, signOut } from "../../services/auth";
import { toMessage } from "../../services/errors";

export default function Login() {
  const { user, isAdmin, loading, error: authError } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [state, setState] = useState({ busy: false, error: "" });
  useDocumentTitle("Acceso administrativo");

  if (isAdmin) return <Navigate to={location.state?.from || "/admin"} replace />;

  async function submit(event) {
    event.preventDefault();
    setState({ busy: true, error: "" });
    try {
      await signIn(form.email.trim(), form.password);
      setState({ busy: false, error: "" });
    } catch (error) {
      setState({ busy: false, error: toMessage(error) });
    }
  }

  let content;
  if (!isSupabaseConfigured) {
    content = (
      <p className="mt-6 text-amber-200">
        Falta conectar Supabase: crea el archivo <code>.env.local</code> a partir de <code>.env.example</code> y
        reinicia la aplicación. Consulta <code>GUIA_SUPABASE.md</code>.
      </p>
    );
  } else if (user && !loading) {
    content = (
      <div className="mt-6">
        <p role="alert" className="text-amber-200">
          {authError ? toMessage(authError) : `La cuenta ${user.email} no está autorizada como administradora.`}
        </p>
        <Button className="mt-4" onClick={() => signOut()}>Cerrar sesión</Button>
      </div>
    );
  } else {
    content = (
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <label>
          Correo
          <input type="email" required autoComplete="username" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${inputClass} mt-2`} />
        </label>
        <label>
          Contraseña
          <input type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={`${inputClass} mt-2`} />
        </label>
        {state.error && <p role="alert" className="text-red-300">{state.error}</p>}
        <Button type="submit" variant="primary" className="py-4" disabled={state.busy || loading}>
          {state.busy || loading ? "Ingresando…" : "Ingresar"}
        </Button>
      </form>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-zinc-900 border border-orange-500/30 rounded-3xl p-8">
        <p className="uppercase tracking-[0.3em] text-orange-400 text-xs font-semibold">TecnoSoluciones Integrales</p>
        <h1 className="mt-3 text-3xl font-black">Panel de administración</h1>
        {content}
        <Link to="/construccion" className="mt-6 inline-block text-orange-400 hover:underline">← Volver a Construcción</Link>
      </div>
    </div>
  );
}
