"use server";

import { db, leads } from "@repo/db";

export type LeadFormState = {
  success: boolean;
  error?: string;
};

export async function submitLead(
  _: LeadFormState,
  formData: FormData
): Promise<LeadFormState> {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;
  const jobTitle = formData.get("jobTitle") as string | null;
  const courseInterest = formData.get("courseInterest") as string | null;
  const message = formData.get("message") as string | null;

  console.log("[submitLead] 📥 수신된 데이터", { name, phone, email, jobTitle, courseInterest, message });

  if (!name || !phone || !email) {
    console.log("[submitLead] ⚠️ 유효성 검사 실패 - 필수 항목 누락");
    return { success: false, error: "필수 항목을 모두 입력해주세요." };
  }

  try {
    console.log("[submitLead] 💾 DB 저장 시도");
    await db.insert(leads).values({
      name,
      phone,
      email,
      jobTitle: jobTitle || null,
      courseInterest: courseInterest || null,
      message: message || null,
    });
    console.log("[submitLead] ✅ DB 저장 성공");
    return { success: true };
  } catch (error) {
    console.error("[submitLead] ❌ DB 저장 실패", error);
    return { success: false, error: "오류가 발생했습니다. 잠시 후 다시 시도해주세요." };
  }
}
