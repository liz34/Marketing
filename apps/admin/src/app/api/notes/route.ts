import { NextRequest, NextResponse } from "next/server";
import { db, notes } from "@repo/db";
import { eq, asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const leadId = Number(req.nextUrl.searchParams.get("leadId"));
  if (!leadId) return NextResponse.json([]);
  const rows = await db
    .select()
    .from(notes)
    .where(eq(notes.leadId, leadId))
    .orderBy(asc(notes.createdAt));
  return NextResponse.json(rows);
}
