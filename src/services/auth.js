import { db } from "../lib/supabase";
import { unwrap } from "./errors";

export async function signIn(email, password) {
  unwrap(await db().auth.signInWithPassword({ email, password }));
}

export async function signOut() {
  unwrap(await db().auth.signOut());
}

export async function checkIsAdmin() {
  return unwrap(await db().rpc("is_admin")) === true;
}
