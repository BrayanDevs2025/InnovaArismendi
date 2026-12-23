import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "../config/env";

export const isSupabaseConfigured = /^https?:\/\//.test(SUPABASE_URL) && SUPABASE_KEY.length > 0;

export const supabase = isSupabaseConfigured ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export function db() {
  if (!supabase) {
    throw new Error("Supabase no está configurado. Completa el archivo .env.local.");
  }
  return supabase;
}
