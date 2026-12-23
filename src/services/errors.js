/** Convierte errores de Supabase en mensajes entendibles. */
export function toMessage(error) {
  const code = error?.code ?? "";
  const text = error?.message ?? String(error);
  if (code === "42501" || /row-level security|not authorized|permission denied/i.test(text))
    return "No tienes permiso para realizar esta acción. Inicia sesión como administrador.";
  if (code === "23505") return "Ya existe un registro con ese nombre.";
  if (code === "23503") return "No se puede eliminar porque está en uso.";
  if (code === "23514") return "Alguno de los datos no cumple el formato permitido.";
  if (code === "PGRST205" || /does not exist|schema cache/i.test(text))
    return "La base de datos aún no está preparada. Ejecuta los scripts de la carpeta supabase/.";
  if (/failed to fetch|networkerror|load failed/i.test(text))
    return "Sin conexión con el servidor. Revisa tu internet e inténtalo de nuevo.";
  if (/invalid login credentials/i.test(text)) return "Correo o contraseña incorrectos.";
  if (/email not confirmed/i.test(text)) return "El correo del usuario no está confirmado en Supabase.";
  return text;
}

export function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}
