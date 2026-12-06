"use server";

import { revalidatePath } from "next/cache";
import { addEntry } from "../lib/db";

export async function postEntry(formData) {
  const name = String(formData.get("name") || "").trim().slice(0, 40);
  const message = String(formData.get("message") || "").trim().slice(0, 500);
  if (!name || !message) return;
  await addEntry(name, message);
  revalidatePath("/");
}
