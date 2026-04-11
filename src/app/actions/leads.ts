"use server";

import { db } from "@/lib/db";
import { leads } from "@/lib/db/schema";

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
  const courseInterest = formData.get("courseInterest") as string | null;
  const message = formData.get("message") as string | null;

  if (!name || !phone || !email) {
    return { success: false, error: "필수 항목을 모두 입력해주세요." };
  }

  try {
    await db.insert(leads).values({
      name,
      phone,
      email,
      courseInterest: courseInterest || null,
      message: message || null,
    });

    return { success: true };
  } catch {
    return { success: false, error: "오류가 발생했습니다. 잠시 후 다시 시도해주세요." };
  }
}
