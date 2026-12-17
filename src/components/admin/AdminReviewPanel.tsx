"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { reviewSubmissionAction } from "@/app/admin/actions";

export interface AdminSubmissionItem {
  id: string;
  project_title: string;
  submitter_name: string;
  institution: string;
  category: string;
  description: string;
  file_path?: string | null;
  file_name: string | null;
  signedUrl?: string | null;
  status: "pending" | "approved" | "rejected";
  admin_notes: string | null;
  created_at: string;
}

export function AdminReviewPanel({
  initialItems,
}: {
  initialItems: AdminSubmissionItem[];
}) {
  const [items, setItems] = useState(initialItems);
  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleAction(
    submissionId: string,
    nextStatus: "approved" | "rejected"
  ) {
    setFeedback(null);
    startTransition(async () => {
      const result = await reviewSubmissionAction({
        submissionId,
        status: nextStatus,
        adminNotes: notesById[submissionId] ?? "",
      });

      if (!result.ok) {
        setFeedback(result.error ?? "Review action failed.");
        return;
      }

      setItems((prev) =>
        prev.map((item) =>
          item.id === submissionId
            ? {
                ...item,
                status: nextStatus,
                admin_notes: notesById[submissionId] ?? item.admin_notes,
              }
            : item
        )
      );
      setFeedback(`Updated submission status to ${nextStatus.toUpperCase()}.`);
    });
  }

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl border border-[#22D3EE]/35 bg-[#0E1A33] px-4 py-3 text-sm text-[#22D3EE]">
          {feedback}
        </div>
      )}

      {items.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center text-sm text-[#94A3B8]">
          No student project submissions found in the review queue yet.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#050B18] px-3 py-1 text-xs font-semibold text-[#F1F5F9]">
                  {item.status === "approved" && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                  )}
                  {item.status === "pending" && (
                    <Clock className="h-3.5 w-3.5 text-amber-300" />
                  )}
                  {item.status === "rejected" && (
                    <XCircle className="h-3.5 w-3.5 text-red-400" />
                  )}
                  {item.status.toUpperCase()}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                  {item.project_title}
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  Submitted by <strong className="text-[#F1F5F9]">{item.submitter_name}</strong>{" "}
                  ({item.institution})
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#94A3B8]">
                {item.description}
              </p>

              {item.file_name && (
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#22D3EE]">
                  <span>Attached file: {item.file_name}</span>
                  {item.signedUrl && (
                    <a
                      href={item.signedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#22D3EE]/40 bg-[#050B18] px-2.5 py-1 font-semibold hover:bg-[#3B82F6]/20 transition-colors"
                    >
                      Inspect Submitted File
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-[#3B82F6]/20 pt-4 sm:flex-row sm:items-center">
                <input
                  id={`admin-notes-${item.id}`}
                  name={`adminNotes-${item.id}`}
                  type="text"
                  aria-label={`Editorial review notes for ${item.project_title}`}
                  placeholder="Optional editorial review notes..."
                  value={notesById[item.id] ?? item.admin_notes ?? ""}
                  onChange={(e) =>
                    setNotesById((prev) => ({
                      ...prev,
                      [item.id]: e.target.value,
                    }))
                  }
                  className="flex-1 rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2 text-xs text-[#F1F5F9]"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleAction(item.id, "approved")}
                    className="btn-highlight rounded-xl px-4 py-2 text-xs disabled:opacity-50"
                  >
                    Approve & Publish
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleAction(item.id, "rejected")}
                    className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
