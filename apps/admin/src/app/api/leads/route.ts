import { NextRequest, NextResponse } from "next/server";
import { db, leads, notes } from "@repo/db";
import { gte, desc, inArray } from "drizzle-orm";
import { timingSafeEqual } from "crypto";

function isValidApiKey(provided: string): boolean {
  const secret = process.env.API_SECRET_KEY ?? "";
  if (!secret || !provided) return false;
  try {
    const a = Buffer.from(provided);
    const b = Buffer.from(secret);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("Authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!isValidApiKey(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const daysParam = req.nextUrl.searchParams.get("days") ?? "7";
  const days = Number(daysParam);
  if (!Number.isInteger(days) || days < 1) {
    return NextResponse.json(
      { error: "days 파라미터는 1 이상의 정수여야 합니다." },
      { status: 400 }
    );
  }

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);

  const allLeads = await db
    .select()
    .from(leads)
    .where(gte(leads.createdAt, cutoff))
    .orderBy(desc(leads.createdAt));

  if (allLeads.length === 0) {
    return NextResponse.json([]);
  }

  const leadIds = allLeads.map((l) => l.id);
  const allNotes = await db
    .select()
    .from(notes)
    .where(inArray(notes.leadId, leadIds));

  const notesByLeadId = new Map<number, typeof allNotes>();
  for (const note of allNotes) {
    const existing = notesByLeadId.get(note.leadId) ?? [];
    existing.push(note);
    notesByLeadId.set(note.leadId, existing);
  }

  const result = allLeads.map((lead) => ({
    ...lead,
    notes: notesByLeadId.get(lead.id) ?? [],
  }));

  return NextResponse.json(result);
}
