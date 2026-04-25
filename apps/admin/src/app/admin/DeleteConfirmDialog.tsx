"use client";

import { deleteLead } from "@/app/actions/admin";
import type { InferSelectModel } from "drizzle-orm";
import type { leads } from "@repo/db";

type Lead = InferSelectModel<typeof leads>;

export default function DeleteConfirmDialog({
  lead,
  onCancel,
}: {
  lead: Lead;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
        <div className="text-3xl mb-3">⚠️</div>
        <h2 className="text-lg font-bold text-gray-900 mb-2">
          정말 삭제하시겠습니까?
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          <span className="font-semibold text-gray-800">{lead.name}</span> 님의
          신청 정보가 영구 삭제되며 복구할 수 없습니다.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            취소
          </button>
          <form action={deleteLead} className="flex-1">
            <input type="hidden" name="id" value={lead.id} />
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors"
            >
              삭제
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
