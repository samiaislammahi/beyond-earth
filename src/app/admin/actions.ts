"use server";

import { revalidatePath } from "next/cache";
import { getVerifiedUser, isAdminUser } from "@/lib/supabase/server";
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

  const { supabase, user } = await getVerifiedUser();
  if (!supabase) {
    return { ok: false, error: "Supabase client is not configured." };
  }
  if (!user || !isAdminUser(user)) {
    return {
      ok: false,
      error: "Unauthorized: administrator role claim is required.",
    };
  }

  const { error } = await supabase
    .from("project_submissions")
    .update({
      status: parsed.data.status,
      admin_notes: parsed.data.adminNotes,
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.submissionId);

  if (error) {
    console.error("reviewSubmissionAction failed:", error.message);
    return {
      ok: false,
      error: "Could not update submission status. Please try again.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/virtual-lab");
  return { ok: true };
}
