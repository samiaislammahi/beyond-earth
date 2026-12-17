"use server";

import { revalidatePath } from "next/cache";
import {
  createClient,
  getVerifiedClaims,
  isAdminFromClaims,
} from "@/lib/supabase/server";
import { submissionReviewSchema } from "@/lib/validations";

export async function reviewSubmissionAction(input: {
  submissionId: string;
  status: "approved" | "rejected" | "pending";
  adminNotes?: string;
}) {
  const parsed = submissionReviewSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid review input.",
    };
  }

  const claims = await getVerifiedClaims();
  if (!claims || !isAdminFromClaims(claims)) {
    return {
      ok: false,
      error: "Unauthorized: administrator role claim is required.",
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return { ok: false, error: "Supabase client is not configured." };
  }

  const reviewerId = typeof claims.sub === "string" ? claims.sub : null;

  const { error } = await supabase
    .from("project_submissions")
    .update({
      status: parsed.data.status,
      admin_notes: parsed.data.adminNotes,
      reviewed_by: reviewerId,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.submissionId);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/admin");
  revalidatePath("/virtual-lab");
  return { ok: true };
}
