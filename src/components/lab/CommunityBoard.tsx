"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Lock,
  MessageSquarePlus,
  Send,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { communityPostSchema } from "@/lib/validations";
import { NASA_CONNECT_CONTENT } from "@/data/nasa-connect";

export type PostType =
  | "ask_scientist"
  | "discussion"
  | "collaboration"
  | "expert_answer";

interface CommunityPostRecord {
  id: string;
  author_name: string;
  author_institution: string | null;
  post_type: PostType;
  title: string;
  body: string;
  target_researcher: string | null;
  consent_to_forward_nasa: boolean;
  is_expert_verified: boolean;
  created_at: string;
}

interface CommunityBoardProps {
  spaceScope: "nasa_connect" | "virtual_lab";
  heading: string;
  subheading: string;
}

const POST_TYPE_LABELS: Record<PostType, string> = {
  ask_scientist: "Ask a Scientist",
  discussion: "Research Discussion",
  collaboration: "Research Collaboration",
  expert_answer: "Expert Answers",
};

export function CommunityBoard({
  spaceScope,
  heading,
  subheading,
}: CommunityBoardProps) {
  const availableTabs: PostType[] =
    spaceScope === "nasa_connect"
      ? ["ask_scientist", "discussion", "collaboration", "expert_answer"]
      : ["discussion", "collaboration", "ask_scientist"];

  const supabaseConfigured = getSupabaseConfig().configured;
  const [activeTab, setActiveTab] = useState<PostType>(availableTabs[0]);
  const [posts, setPosts] = useState<CommunityPostRecord[]>([]);
  const [loading, setLoading] = useState(supabaseConfigured);
  const [userId, setUserId] = useState<string | null>(null);

  const [authorName, setAuthorName] = useState("");
  const [authorInstitution, setAuthorInstitution] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [targetResearcher, setTargetResearcher] = useState("");
  const [consentForward, setConsentForward] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function fetchPosts() {
    const supabase = createClient();
    if (!supabase) return;

    const [{ data: userData }, { data: rows }] = await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from("community_posts")
        .select(
          "id, author_name, author_institution, post_type, title, body, target_researcher, consent_to_forward_nasa, is_expert_verified, created_at"
        )
        .eq("space_scope", spaceScope)
        .order("created_at", { ascending: false })
        .limit(30),
    ]);

    setUserId(userData.user?.id ?? null);
    if (rows) setPosts(rows as CommunityPostRecord[]);
    setLoading(false);
  }

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    let active = true;

    async function loadData() {
      if (!supabase) return;
      const [userRes, postsRes] = await Promise.all([
        supabase.auth.getUser(),
        supabase
          .from("community_posts")
          .select(
            "id, author_name, author_institution, post_type, title, body, target_researcher, consent_to_forward_nasa, is_expert_verified, created_at"
          )
          .eq("space_scope", spaceScope)
          .order("created_at", { ascending: false })
          .limit(30),
      ]);
      if (!active) return;
      setUserId(userRes.data.user?.id ?? null);
      if (postsRes.data) setPosts(postsRes.data as CommunityPostRecord[]);
      setLoading(false);
    }

    loadData();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadData();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [spaceScope]);

  async function handlePost(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    const postTypeToCreate: PostType =
      activeTab === "expert_answer" ? "ask_scientist" : activeTab;

    const parsed = communityPostSchema.safeParse({
      spaceScope,
      postType: postTypeToCreate,
      authorName,
      authorInstitution,
      title,
      body,
      targetResearcher,
      consentToForwardNasa: consentForward,
    });

    if (!parsed.success) {
      setFeedback({
        type: "error",
        text: parsed.error.issues[0]?.message ?? "Please review your entry.",
      });
      return;
    }

    const supabase = createClient();
    if (!supabase || !userId) {
      setFeedback({
        type: "error",
        text: "Please sign in first to post in the discussion board.",
      });
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("community_posts").insert({
      user_id: userId,
      space_scope: spaceScope,
      post_type: postTypeToCreate,
      author_name: parsed.data.authorName,
      author_institution: parsed.data.authorInstitution,
      title: parsed.data.title,
      body: parsed.data.body,
      target_researcher: parsed.data.targetResearcher,
      consent_to_forward_nasa: parsed.data.consentToForwardNasa,
      is_expert_verified: false,
    });

    setSubmitting(false);

    if (error) {
      setFeedback({
        type: "error",
        text: "Could not publish your post. Please verify your entries and try again.",
      });
      return;
    }

    setTitle("");
    setBody("");
    setConsentForward(false);
    setFeedback({
      type: "success",
      text: "Posted to the BEYOND EARTH community discussion board!",
    });
    await fetchPosts();
  }

  const filteredPosts = posts.filter((p) => p.post_type === activeTab);

  return (
    <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="space-y-1 border-b border-[#3B82F6]/20 pb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Community & Collaboration
        </span>
        <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
          {heading}
        </h3>
        <p className="text-sm text-[#94A3B8]">{subheading}</p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist">
        {availableTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
              activeTab === tab
                ? "bg-[#3B82F6] text-[#F1F5F9]"
                : "border border-[#3B82F6]/25 bg-[#050B18] text-[#94A3B8] hover:text-[#F1F5F9]"
            }`}
          >
            {POST_TYPE_LABELS[tab]}
          </button>
        ))}
      </div>

      {/* Notice for Ask a Scientist & Expert Answers */}
      {activeTab === "expert_answer" ? (
        <div className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-4 text-xs sm:text-sm text-[#94A3B8]">
          Expert Answers are published only when a verified researcher
          explicitly consents to share their educational response publicly.
        </div>
      ) : !supabaseConfigured ? (
        <div className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-4 text-xs sm:text-sm text-[#94A3B8]">
          Connect Supabase in <code className="text-[#22D3EE]">.env.local</code>{" "}
          to activate live community Q&A and collaboration threads.
        </div>
      ) : !userId ? (
        <div className="flex flex-col gap-3 rounded-xl border border-[#22D3EE]/30 bg-[#050B18]/80 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#94A3B8]">
            <Lock className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
            <span>
              Sign in to post questions, join research discussions, or seek
              collaboration partners.
            </span>
          </div>
          <Link
            href={`/auth?next=${
              spaceScope === "nasa_connect" ? "/nasa-connect" : "/virtual-lab"
            }`}
            className="btn-highlight shrink-0 rounded-xl px-4 py-2 text-xs"
          >
            Sign In to Post
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePost}
          className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-5 space-y-4"
        >
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            New {POST_TYPE_LABELS[activeTab]} Post
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <label htmlFor={`cb-author-${spaceScope}`} className="space-y-1 text-xs text-[#94A3B8]">
              <span>Your Name *</span>
              <input
                id={`cb-author-${spaceScope}`}
                name="authorName"
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/70 px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>
            <label htmlFor={`cb-inst-${spaceScope}`} className="space-y-1 text-xs text-[#94A3B8]">
              <span>Institution / Background</span>
              <input
                id={`cb-inst-${spaceScope}`}
                name="authorInstitution"
                type="text"
                value={authorInstitution}
                onChange={(e) => setAuthorInstitution(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/70 px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>
          </div>

          {activeTab === "ask_scientist" && (
            <label htmlFor={`cb-target-${spaceScope}`} className="block space-y-1 text-xs text-[#94A3B8]">
              <span>Relevant NASA Glenn Topic / Contact Area (Optional)</span>
              <select
                id={`cb-target-${spaceScope}`}
                name="targetResearcher"
                value={targetResearcher}
                onChange={(e) => setTargetResearcher(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/70 px-3 py-2 text-sm text-[#F1F5F9]"
              >
                <option value="">General Space Textile Inquiry</option>
                {NASA_CONNECT_CONTENT.researchers.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name} — {r.roleOrFocus}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label htmlFor={`cb-title-${spaceScope}`} className="block space-y-1 text-xs text-[#94A3B8]">
            <span>Topic Title *</span>
            <input
              id={`cb-title-${spaceScope}`}
              name="postTitle"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your research question or collaboration idea"
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/70 px-3 py-2 text-sm text-[#F1F5F9]"
            />
          </label>

          <label htmlFor={`cb-body-${spaceScope}`} className="block space-y-1 text-xs text-[#94A3B8]">
            <span>Details *</span>
            <textarea
              id={`cb-body-${spaceScope}`}
              name="postBody"
              required
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share details, hypotheses, or test parameters..."
              className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/70 px-3 py-2 text-sm text-[#F1F5F9]"
            />
          </label>

          {activeTab === "ask_scientist" && (
            <label htmlFor={`cb-consent-${spaceScope}`} className="flex items-start gap-2.5 text-xs text-[#94A3B8]">
              <input
                id={`cb-consent-${spaceScope}`}
                name="consentForward"
                type="checkbox"
                checked={consentForward}
                onChange={(e) => setConsentForward(e.target.checked)}
                className="mt-0.5 accent-[#22D3EE]"
              />
              <span>
                I understand my question is posted to BEYOND EARTH&apos;s
                community discussion board first, and any outreach to NASA
                occurs only with my explicit consent through officially
                published nasa.gov channels.
              </span>
            </label>
          )}

          {feedback && (
            <p
              className={`text-xs ${
                feedback.type === "success" ? "text-[#22D3EE]" : "text-red-400"
              }`}
            >
              {feedback.text}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-highlight inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            {submitting ? "Posting..." : "Publish to Discussion"}
          </button>
        </form>
      )}

      {/* Posts Feed */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-[#94A3B8]">Loading discussions...</p>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/65 p-5 text-sm text-[#94A3B8]">
            No entries yet in <strong>{POST_TYPE_LABELS[activeTab]}</strong>.
            Be the first student or researcher to start this thread!
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/80 p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                  {POST_TYPE_LABELS[post.post_type]}
                  {post.target_researcher ? ` · ${post.target_researcher}` : ""}
                </span>
                {post.is_expert_verified && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#22D3EE]/40 bg-[#0E1A33] px-2.5 py-0.5 text-[11px] text-[#22D3EE]">
                    <CheckCircle2 className="h-3 w-3" /> Verified Response
                  </span>
                )}
              </div>
              <h4 className="font-display text-lg font-bold text-[#F1F5F9]">
                {post.title}
              </h4>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                {post.body}
              </p>
              <p className="text-xs text-[#94A3B8]/80">
                Posted by <strong className="text-[#F1F5F9]">{post.author_name}</strong>
                {post.author_institution ? ` · ${post.author_institution}` : ""}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
