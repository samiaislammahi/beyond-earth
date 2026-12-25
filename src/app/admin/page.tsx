import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { getVerifiedUser, isAdminUser } from "@/lib/supabase/server";
import { isSafeHttpUrl, isSafeStoragePath } from "@/lib/validations";
import {
  AdminReviewPanel,
  type AdminSubmissionItem,
} from "@/components/admin/AdminReviewPanel";

export const metadata: Metadata = {
  title: "Admin Submission Review",
  description:
    "Editorial review queue for approving Virtual Learning Lab project submissions before public publication.",
};

async function AdminQueueContent() {
  const { supabase, user } = await getVerifiedUser();

  if (!user) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center space-y-4">
        <p className="font-display text-xl font-bold text-[#F1F5F9]">
          Administrator Sign-In Required
        </p>
        <p className="text-sm text-[#94A3B8]">
          Please sign in with an administrator account carrying{" "}
          <code className="text-[#22D3EE]">app_metadata.role = &quot;admin&quot;</code>{" "}
          to review student project submissions.
        </p>
        <Link
          href="/auth?next=/admin"
          className="btn-highlight inline-block rounded-xl px-5 py-2.5 text-sm"
        >
          Sign In
        </Link>
      </div>
    );
  }

  if (!isAdminUser(user)) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center space-y-3">
        <p className="font-display text-xl font-bold text-[#F1F5F9]">
          Access Restricted
        </p>
        <p className="text-sm text-[#94A3B8]">
          Your signed-in account does not have administrator review permissions.
        </p>
      </div>
    );
  }

  const { data } = supabase
    ? await supabase
        .from("project_submissions")
        .select(
          "id, project_title, submitter_name, institution, category, description, file_path, file_name, status, admin_notes, created_at"
        )
        .order("created_at", { ascending: false })
        .limit(50)
    : { data: [] };

  const enrichedItems: AdminSubmissionItem[] = await Promise.all(
    (data ?? []).map(async (row) => {
      let signedUrl: string | null = null;
      if (supabase && isSafeStoragePath(row.file_path)) {
        const { data: signed } = await supabase.storage
          .from("project-files")
          .createSignedUrl(row.file_path, 3600);
        signedUrl =
          signed?.signedUrl && isSafeHttpUrl(signed.signedUrl)
            ? signed.signedUrl
            : null;
      }
      return {
        ...(row as AdminSubmissionItem),
        signedUrl,
      };
    })
  );

  return <AdminReviewPanel initialItems={enrichedItems} />;
}

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Moderation & Editorial Control
        </span>
        <h1 className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
          Student Submission Approval Queue
        </h1>
        <p className="text-sm text-[#94A3B8]">
          Every student project submitted through the Virtual Learning Lab stays
          private until reviewed and approved here.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="glass-card rounded-2xl p-8 text-sm text-[#94A3B8]">
            Verifying administrator credentials...
          </div>
        }
      >
        <AdminQueueContent />
      </Suspense>
    </div>
  );
}
