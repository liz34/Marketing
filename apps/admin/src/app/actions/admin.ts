"use server";

import { db, leads, notes } from "@repo/db";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME } from "@/lib/auth";

export async function updateLead(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;
  const jobTitle = (formData.get("jobTitle") as string) || null;
  const courseInterest = (formData.get("courseInterest") as string) || null;
  const message = (formData.get("message") as string) || null;

  if (!id || !name || !phone || !email) return;

  await db
    .update(leads)
    .set({ name, phone, email, jobTitle, courseInterest, message })
    .where(eq(leads.id, id));

  redirect("/admin");
}

export async function deleteLead(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(leads).where(eq(leads.id, id));
  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/admin/login");
}

export async function addNote(formData: FormData) {
  const leadId = Number(formData.get("leadId"));
  const content = (formData.get("content") as string)?.trim();
  const author = ((formData.get("author") as string) || "관리자").trim();
  if (!leadId || !content) return;
  await db.insert(notes).values({ leadId, content, author });
}

export async function deleteNote(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(notes).where(eq(notes.id, id));
}
