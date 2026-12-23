/* Piezas visuales compartidas del panel. */
export const inputClass =
  "w-full bg-black border border-white/15 rounded-xl px-4 py-3 outline-none focus:border-orange-500 scheme-dark";

export function Button({ variant = "secondary", className = "", type = "button", ...props }) {
  const styles = {
    primary: "bg-orange-500 hover:bg-orange-600 font-bold",
    secondary: "border border-white/20 hover:border-orange-500",
    danger: "border border-red-500/50 text-red-300 hover:bg-red-500/20",
  };
  return (
    <button
      type={type}
      className={`px-4 py-2 rounded-xl transition disabled:opacity-40 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

export function PageHeader({ title, children }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <h1 className="text-3xl font-black">{title}</h1>
      <div className="flex flex-wrap gap-3">{children}</div>
    </header>
  );
}

export function Panel({ className = "", ...props }) {
  return <section className={`bg-zinc-900 border border-orange-500/20 rounded-3xl p-5 sm:p-6 ${className}`} {...props} />;
}

export function Status({ state, children }) {
  if (state.error) {
    return (
      <Panel role="alert">
        <p className="text-red-300">{state.error}</p>
        <Button className="mt-4" onClick={state.reload}>Reintentar</Button>
      </Panel>
    );
  }
  if (!state.data) return <p role="status" className="text-gray-400">Cargando…</p>;
  return children;
}
