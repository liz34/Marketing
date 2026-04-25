"use client";

import { useRef, useState, useTransition } from "react";
import type { InferSelectModel } from "drizzle-orm";
import type { leads, notes } from "@repo/db";
import { addNote, deleteNote } from "@/app/actions/admin";

type Lead = InferSelectModel<typeof leads>;
type Note = InferSelectModel<typeof notes>;

export default function NotesModal({
  lead,
  initialNotes,
  onClose,
}: {
  lead: Lead;
  initialNotes: Note[];
  onClose: () => void;
}) {
  const [noteList, setNoteList] = useState<Note[]>(initialNotes);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  function handleAdd(formData: FormData) {
    startTransition(async () => {
      await addNote(formData);
      const res = await fetch(`/api/notes?leadId=${lead.id}`);
      const updated: Note[] = await res.json();
      setNoteList(updated);
      formRef.current?.reset();
    });
  }

  function handleDelete(noteId: number) {
    startTransition(async () => {
      const fd = new FormData();
      fd.set("id", String(noteId));
      await deleteNote(fd);
      setNoteList((prev) => prev.filter((n) => n.id !== noteId));
    });
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="font-bold text-gray-900">{lead.name} 메모</h2>
            <p className="text-xs text-gray-400">{lead.phone} · {lead.email}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-light">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {noteList.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">등록된 메모가 없습니다.</p>
          ) : (
            noteList.map((note) => (
              <div key={note.id} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-gray-800 flex-1 whitespace-pre-wrap">{note.content}</p>
                  <button
                    onClick={() => handleDelete(note.id)}
                    disabled={isPending}
                    className="text-xs text-red-400 hover:text-red-600 flex-shrink-0"
                  >
                    삭제
                  </button>
                </div>
                <div className="mt-2 flex gap-2 text-xs text-gray-400">
                  <span>{note.author}</span>
                  <span>·</span>
                  <span>{new Date(note.createdAt).toLocaleString("ko-KR")}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <form ref={formRef} action={handleAdd} className="px-6 py-4 border-t border-gray-100 space-y-2">
          <input type="hidden" name="leadId" value={lead.id} />
          <input
            name="author"
            placeholder="작성자 (선택)"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <textarea
              name="content"
              required
              rows={2}
              placeholder="메모 내용을 입력하세요"
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 self-end"
            >
              추가
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
