"use client";

import { useActionState, useEffect } from "react";
import { submitLead, type LeadFormState } from "@/app/actions/leads";

const initialState: LeadFormState = { success: false };

export default function LeadFormSection() {
  const [state, formAction, isPending] = useActionState(submitLead, initialState);

  useEffect(() => {
    if (state === initialState) return;
    if (state.success) {
      console.log("[LeadForm] ✅ 제출 성공", state);
    } else if (state.error) {
      console.log("[LeadForm] ❌ 제출 실패", state);
    }
  }, [state]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const data = new FormData(form);
    console.log("[LeadForm] 📤 폼 제출 시작", {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      jobTitle: data.get("jobTitle"),
      courseInterest: data.get("courseInterest"),
      message: data.get("message"),
    });
  }

  return (
    <section id="form" className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 왼쪽 텍스트 */}
          <div className="text-white">
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-6">
              무료 상담 신청
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
              지금 신청하면<br />
              <span className="text-yellow-300">전문 컨설턴트</span>가<br />
              24시간 내 연락드립니다
            </h2>
            <ul className="space-y-3">
              {[
                "내게 맞는 과정 1:1 추천",
                "수강료 및 할인 혜택 안내",
                "취업 성공 사례 공유",
                "학습 로드맵 설계 도움",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-blue-100">
                  <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs text-white flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 오른쪽 폼 */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            {state.success ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">신청이 완료되었습니다!</h3>
                <p className="text-gray-500 text-sm">
                  담당 컨설턴트가 24시간 내로 연락드릴 예정입니다.<br />
                  조금만 기다려 주세요.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-6">무료 상담 신청</h3>
                <form action={formAction} onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="홍길동"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="010-0000-0000"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      이메일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="hello@example.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      직무
                    </label>
                    <input
                      type="text"
                      name="jobTitle"
                      placeholder="예) 직장인, 대학생, 취업준비생"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      관심 과정
                    </label>
                    <select
                      name="courseInterest"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-500"
                    >
                      <option value="">선택해주세요</option>
                      <option>프론트엔드 개발</option>
                      <option>AI 활용 실무</option>
                      <option>데이터 분석</option>
                      <option>UX/UI 디자인</option>
                      <option>아직 모르겠어요</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      문의사항
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="궁금한 점이나 상황을 자유롭게 적어주세요."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    />
                  </div>

                  {state.error && (
                    <p className="text-sm text-red-500">{state.error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isPending ? "신청 중..." : "무료 상담 신청하기"}
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    개인정보는 상담 목적으로만 사용되며 제3자에게 제공되지 않습니다.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
