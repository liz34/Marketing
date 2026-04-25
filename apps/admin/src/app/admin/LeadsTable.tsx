"use client";

import { useState } from "react";
import type { InferSelectModel } from "drizzle-orm";
import type { leads, notes } from "@repo/db";
import EditModal from "./EditModal";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import NotesModal from "./NotesModal";

type Lead = InferSelectModel<typeof leads>;
type Note = InferSelectModel<typeof notes>;

export default function LeadsTable({ leads }: { leads: Lead[] }) {
  const [editLead, setEditLead] = useState<Lead | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Lead | null>(null);
  const [notesLead, setNotesLead] = useState<Lead | null>(null);
  const [initialNotes, setInitialNotes] = useState<Note[]>([]);

  async function openNotes(lead: Lead) {
    const res = await fetch(`/api/notes?leadId=${lead.id}`);
    const data: Note[] = await res.json();
    setInitialNotes(data);
    setNotesLead(lead);
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {[
                  "ID",
                  "이름",
                  "연락처",
                  "이메일",
                  "직무",
                  "관심 과정",
                  "문의사항",
                  "신청일",
                  "메모",
                  "관리",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-12 text-center text-gray-400"
                  >
                    아직 신청 내역이 없습니다.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 text-gray-400">{lead.id}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {lead.name}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{lead.phone}</td>
                    <td className="px-4 py-3 text-gray-600">{lead.email}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {lead.jobTitle ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {lead.courseInterest ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-600 max-w-xs truncate">
                      {lead.message ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-400 whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString("ko-KR")}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => openNotes(lead)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-700 hover:bg-yellow-100 font-medium transition-colors"
                      >
                        메모
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditLead(lead)}
                          className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium transition-colors"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => setDeleteTarget(lead)}
                          className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-medium transition-colors"
                        >
                          삭제
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editLead && (
        <EditModal lead={editLead} onClose={() => setEditLead(null)} />
      )}
      {deleteTarget && (
        <DeleteConfirmDialog
          lead={deleteTarget}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
      {notesLead && (
        <NotesModal
          lead={notesLead}
          initialNotes={initialNotes}
          onClose={() => setNotesLead(null)}
        />
      )}
    </>
  );
}
