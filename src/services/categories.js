import { db } from "../lib/supabase";
import { unwrap } from "./errors";

export async function listCategories() {
  return unwrap(await db().from("categories").select("*").order("sort_order").order("name"));
}

export async function createCategory(name, sort_order, area) {
  unwrap(await db().from("categories").insert({ name: name.trim(), sort_order, area }).select().single());
}

export async function updateCategory(id, changes) {
  unwrap(await db().from("categories").update(changes).eq("id", id).select().single());
}

export async function deleteCategory(id) {
  unwrap(await db().from("categories").delete().eq("id", id).select().single());
}
