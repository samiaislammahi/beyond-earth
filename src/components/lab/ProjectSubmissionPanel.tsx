"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FileUp,
  FolderKanban,
  Lock,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import {
  PROJECT_CATEGORIES,
  isSafeHttpUrl,
  isSafeStoragePath,
  projectSubmissionSchema,
  sanitizeUploadFileName,
  validateUploadFile,
  verifyFileMagicBytes,
} from "@/lib/validations";

interface SubmissionRecord {
  id: string;
  project_title: string;
  submitter_name: string;
  institution: string;
  category: string;
  description: string;
  file_path: string | null;
  file_name: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
  signedUrl?: string | null;
}

function generateUploadNonce(): string {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function ProjectSubmissionPanel() {
  const supabaseConfigured = getSupabaseConfig().configured;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(supabaseConfigured);

  const [projectTitle, setProjectTitle] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [institution, setInstitution] = useState("");
  const [category, setCategory] = useState<(typeof PROJECT_CATEGORIES)[number]>(
    PROJECT_CATEGORIES[0]
  );
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function queryAndEnrichSubmissions(
    supabase: NonNullable<ReturnType<typeof createClient>>
  ) {
    const [{ data: userData }, { data: rows }] = await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from("project_submissions")
        .select(
          "id, project_title, submitter_name, institution, category, description, file_path, file_name, status, created_at"
        )
        .order("created_at", { ascending: false })
        .limit(24),
    ]);

    const user = userData.user;
    let enriched: SubmissionRecord[] = [];
    if (rows) {
      enriched = await Promise.all(
        rows.map(async (row) => {
          let signedUrl: string | null = null;
          // Signing private Storage URLs requires an authenticated session;
          // skip for anon visitors to avoid 400/403 storage API errors.
          if (isSafeStoragePath(row.file_path) && user?.id) {
            const { data: signed } = await supabase.storage
              .from("project-files")
              .createSignedUrl(row.file_path, 3600);
            signedUrl =
              signed?.signedUrl && isSafeHttpUrl(signed.signedUrl)
                ? signed.signedUrl
                : null;
          }
          return { ...(row as SubmissionRecord), signedUrl };
        })
      );
    }

    return {
      uid: user?.id ?? null,
      admin: user?.app_metadata?.role === "admin",
      enriched,
    };
  }

  async function loadSubmissions() {
    const supabase = createClient();
    if (!supabase) return;
    const res = await queryAndEnrichSubmissions(supabase);
    setUserId(res.uid);
    setIsAdmin(res.admin);
    setSubmissions(res.enriched);
    setLoading(false);
  }

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    let active = true;

    queryAndEnrichSubmissions(supabase).then((res) => {
      if (!active) return;
      setUserId(res.uid);
      setIsAdmin(res.admin);
      setSubmissions(res.enriched);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      queryAndEnrichSubmissions(supabase).then((res) => {
        if (!active) return;
        setUserId(res.uid);
        setIsAdmin(res.admin);
        setSubmissions(res.enriched);
        setLoading(false);
      });
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    const parsed = projectSubmissionSchema.safeParse({
      projectTitle,
      submitterName,
      institution,
      category,
      description,
    });

    if (!parsed.success) {
      setFeedback({
        type: "error",
        text: parsed.error.issues[0]?.message ?? "Check your form entries.",
      });
      return;
    }

    const fileErr = validateUploadFile(file);
    if (fileErr) {
      setFeedback({ type: "error", text: fileErr });
      return;
    }

    if (file) {
      const magicErr = await verifyFileMagicBytes(file);
      if (magicErr) {
        setFeedback({ type: "error", text: magicErr });
        return;
      }
    }

    const supabase = createClient();
    if (!supabase || !userId) {
      setFeedback({
        type: "error",
        text: "Please sign in first to submit a research project.",
      });
      return;
    }

    setSubmitting(true);

    let filePath: string | null = null;
    let fileName: string | null = null;
    let fileMime: string | null = null;
    let fileSizeBytes: number | null = null;

    if (file) {
      const cleanName = sanitizeUploadFileName(file.name);
      const storagePath = `${userId}/${generateUploadNonce()}-${cleanName}`;
      const { error: uploadError } = await supabase.storage
        .from("project-files")
        .upload(storagePath, file, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        setSubmitting(false);
        setFeedback({
          type: "error",
          text: "File upload failed. Verify file format and size (PDF, PNG, JPG, or WEBP up to 10 MB) and try again.",
        });
        return;
      }

      filePath = storagePath;
      fileName = cleanName;
      fileMime = file.type;
      fileSizeBytes = file.size;
    }

    const { error: insertError } = await supabase
      .from("project_submissions")
      .insert({
        user_id: userId,
        project_title: parsed.data.projectTitle,
        submitter_name: parsed.data.submitterName,
        institution: parsed.data.institution,
        category: parsed.data.category,
        description: parsed.data.description,
        file_path: filePath,
        file_name: fileName,
        file_mime: fileMime,
        file_size_bytes: fileSizeBytes,
        status: "pending",
      });

    setSubmitting(false);

    if (insertError) {
      if (filePath) {
        await supabase.storage.from("project-files").remove([filePath]);
      }
      setFeedback({
        type: "error",
        text: "Submission failed. Please verify your entries and try again.",
      });
      return;
    }

    setProjectTitle("");
    setDescription("");
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFeedback({
      type: "success",
      text: "Project submitted! It is now in Pending Review and will appear publicly once approved by an administrator.",
    });
    await loadSubmissions();
  }

  return (
    <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3B82F6]/20 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
            4. Research &amp; Project Submission
          </span>
          <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
            Share Student Research, Posters &amp; Experimental Work
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Categories: Textile Research Projects, Experimental Results,
            Scientific Posters, Student Innovation, Research Presentations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/35 bg-[#050B18] px-3 py-1 text-xs font-medium text-[#22D3EE]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Admin Review &amp; Approval Required
          </span>
          {isAdmin && (
            <Link
              href="/admin"
              className="btn-highlight rounded-xl px-3.5 py-1.5 text-xs"
            >
              Open Admin Queue
            </Link>
          )}
        </div>
      </div>

      {/* Submission Form */}
      {!supabaseConfigured ? (
        <div className="rounded-xl border border-[#3B82F6]/30 bg-[#050B18]/80 p-5 text-sm text-[#94A3B8] space-y-2">
          <p className="font-semibold text-[#F1F5F9]">
            Supabase Connection Needed for Live File Uploads &amp; Approvals
          </p>
          <p>
            Configure <code className="text-[#22D3EE]">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
            and{" "}
            <code className="text-[#22D3EE]">
              NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
            </code>{" "}
            in <code className="text-[#22D3EE]">.env.local</code> and apply{" "}
            <code className="text-[#22D3EE]">
              supabase/migrations/001_initial_schema.sql
            </code>{" "}
            to enable student project uploads and admin moderation.
          </p>
        </div>
      ) : !userId ? (
        <div className="flex flex-col gap-4 rounded-xl border border-[#22D3EE]/30 bg-[#050B18]/85 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
            <div>
              <p className="font-display text-base font-bold text-[#F1F5F9]">
                Sign in to Submit Your Work
              </p>
              <p className="text-xs sm:text-sm text-[#94A3B8]">
                Authenticated students and researchers can upload posters,
                presentations, or project summaries for editorial review before
                publication.
              </p>
            </div>
          </div>
          <Link
            href="/auth?next=/virtual-lab"
            className="btn-highlight shrink-0 rounded-xl px-5 py-2.5 text-xs sm:text-sm"
          >
            Sign In / Register
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label
            htmlFor="sub-project-title"
            className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]"
          >
            <span>Project Title *</span>
            <input
              id="sub-project-title"
              name="projectTitle"
              type="text"
              required
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              placeholder="e.g. Abrasion Evaluation of Coated Aramid Weaves"
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
            />
          </label>

          <label
            htmlFor="sub-category"
            className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]"
          >
            <span>Category *</span>
            <select
              id="sub-category"
              name="category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as (typeof PROJECT_CATEGORIES)[number])
              }
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
            >
              {PROJECT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label
            htmlFor="sub-name"
            className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]"
          >
            <span>Your Name *</span>
            <input
              id="sub-name"
              name="submitterName"
              type="text"
              required
              value={submitterName}
              onChange={(e) => setSubmitterName(e.target.value)}
              placeholder="Full name"
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
            />
          </label>

          <label
            htmlFor="sub-institution"
            className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]"
          >
            <span>Institution / University *</span>
            <input
              id="sub-institution"
              name="institution"
              type="text"
              required
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="e.g. BUTEX / Jhenaidah Textile Engineering College"
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
            />
          </label>

          <label
            htmlFor="sub-description"
            className="sm:col-span-2 space-y-1.5 text-xs sm:text-sm text-[#94A3B8]"
          >
            <span>Project Description *</span>
            <textarea
              id="sub-description"
              name="description"
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your objective, textile materials, test standard or simulation approach, and observations..."
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
            />
          </label>

          <label
            htmlFor="sub-file"
            className="sm:col-span-2 space-y-1.5 text-xs sm:text-sm text-[#94A3B8]"
          >
            <span>File Upload (PDF, PNG, JPG, or WEBP · max 10 MB)</span>
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-[#3B82F6]/40 bg-[#050B18]/70 p-4">
              <FileUp className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <input
                ref={fileInputRef}
                id="sub-file"
                name="projectFile"
                type="file"
                accept=".pdf,image/png,image/jpeg,image/webp"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="text-xs text-[#F1F5F9] file:mr-3 file:rounded-lg file:border-0 file:bg-[#3B82F6]/25 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#22D3EE]"
              />
            </div>
          </label>

          {feedback && (
            <p
              className={`sm:col-span-2 text-sm ${
                feedback.type === "success" ? "text-[#22D3EE]" : "text-red-400"
              }`}
            >
              {feedback.text}
            </p>
          )}

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#94A3B8]">
              Status upon submit: <strong>Pending Admin Review</strong>
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="btn-highlight rounded-xl px-6 py-2.5 text-sm disabled:opacity-50"
            >
              {submitting ? "Uploading..." : "Submit for Review"}
            </button>
          </div>
        </form>
      )}

      {/* Approved & Own Pending Showcase */}
      <div className="space-y-4 border-t border-[#3B82F6]/20 pt-6">
        <h4 className="font-display text-lg font-bold text-[#F1F5F9]">
          Published Research Showcase &amp; Your Submissions
        </h4>

        {loading ? (
          <p className="text-sm text-[#94A3B8]">Loading showcase...</p>
        ) : submissions.length === 0 ? (
          <p className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/70 p-4 text-sm text-[#94A3B8]">
            No approved student submissions published yet. Once submitted and
            approved by an administrator, student research projects and posters
            appear here.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {submissions.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#3B82F6]/30 bg-[#0E1A33] px-2.5 py-0.5 text-[11px] text-[#F1F5F9]">
                    {item.status === "approved" && (
                      <CheckCircle2 className="h-3 w-3 text-[#22D3EE]" />
                    )}
                    {item.status === "pending" && (
                      <Clock className="h-3 w-3 text-amber-300" />
                    )}
                    {item.status === "rejected" && (
                      <XCircle className="h-3 w-3 text-red-400" />
                    )}
                    {item.status.toUpperCase()}
                  </span>
                </div>
                <h5 className="font-display text-lg font-bold text-[#F1F5F9]">
                  {item.project_title}
                </h5>
                <p className="text-xs text-[#94A3B8]">
                  {item.submitter_name} · {item.institution}
                </p>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
                {item.file_path && (
                  item.signedUrl ? (
                    <a
                      href={item.signedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
                    >
                      View Attachment ({item.file_name ?? "file"})
                    </a>
                  ) : (
                    <Link
                      href="/auth?next=/virtual-lab"
                      className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#22D3EE]"
                    >
                      Attachment ({item.file_name ?? "file"}) · Sign in to download
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
