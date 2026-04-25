import { db, leads } from "@repo/db";
import { desc } from "drizzle-orm";
import LeadsTable from "./LeadsTable";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const allLeads = await db
    .select()
    .from(leads)
    .orderBy(desc(leads.createdAt));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">상담 신청 목록</h1>
        <p className="text-sm text-gray-500 mt-1">총 {allLeads.length}건</p>
      </div>
      <LeadsTable leads={allLeads} />
    </div>
  );
}
