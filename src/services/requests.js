import { db } from "../lib/supabase";
import { unwrap } from "./errors";

// Sin .select(): los visitantes pueden enviar solicitudes pero no leerlas.
export async function sendRequest(values) {
  unwrap(await db().from("contact_requests").insert(values));
}

export async function listRequests() {
  return unwrap(await db().from("contact_requests").select("*").order("created_at", { ascending: false }));
}

export async function setRequestStatus(id, status) {
  unwrap(await db().from("contact_requests").update({ status }).eq("id", id).select().single());
}

export async function deleteRequest(id) {
  unwrap(await db().from("contact_requests").delete().eq("id", id).select().single());
}
