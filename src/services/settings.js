import { db } from "../lib/supabase";
import { unwrap } from "./errors";

export async function getSettings() {
  return unwrap(await db().from("site_settings").select("*").eq("id", 1).maybeSingle());
}

export async function saveSettings(values) {
  return unwrap(await db().from("site_settings").update(values).eq("id", 1).select().single());
}
