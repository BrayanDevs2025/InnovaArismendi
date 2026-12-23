const env = import.meta.env;

export const SUPABASE_URL = (env.VITE_SUPABASE_URL ?? "").trim();
export const SUPABASE_KEY = (env.VITE_SUPABASE_ANON_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || "").trim();
export const FALLBACK_WHATSAPP = (env.VITE_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const PHOTO_BUCKET = "project-photos";
export const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
