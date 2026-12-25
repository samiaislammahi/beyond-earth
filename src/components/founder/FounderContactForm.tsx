"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { FOUNDER_CONTENT } from "@/data/founder";
import { founderContactSchema } from "@/lib/validations";
import { createClient } from "@/lib/supabase/client";

export function FounderContactForm() {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    const parsed = founderContactSchema.safeParse({
      senderName,
      senderEmail,
      organization,
      subject,
      message,
    });

    if (!parsed.success) {
      setFeedback({
        type: "error",
        text: parsed.error.issues[0]?.message ?? "Please review your inputs.",
      });
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      // Fallback: open pre-filled email if Supabase env isn't configured yet
      const mailto = `mailto:${FOUNDER_CONTENT.email}?subject=${encodeURIComponent(
        parsed.data.subject
      )}&body=${encodeURIComponent(
        `From: ${parsed.data.senderName} (${parsed.data.senderEmail})\nOrganization: ${parsed.data.organization}\n\n${parsed.data.message}`
      )}`;
      window.location.href = mailto;
      setFeedback({
        type: "success",
        text: "Opening your email client addressed directly to samiaislam6770@gmail.com.",
      });
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("founder_messages").insert({
      sender_name: parsed.data.senderName,
      sender_email: parsed.data.senderEmail,
      organization: parsed.data.organization,
      subject: parsed.data.subject,
      message: parsed.data.message,
    });
    setSubmitting(false);

    if (error) {
      setFeedback({
        type: "error",
        text: `Unable to submit your message right now. Please try again or email ${FOUNDER_CONTENT.email} directly below.`,
      });
      return;
    }

    setSenderName("");
    setSenderEmail("");
    setOrganization("");
    setSubject("");
    setMessage("");
    setFeedback({
      type: "success",
      text: "Message delivered! Thank you for connecting with Samia Islam Mahi.",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor="founder-sender-name" className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
          <span>Your Name *</span>
          <input
            id="founder-sender-name"
            name="senderName"
            type="text"
            autoComplete="name"
            required
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
          />
        </label>

        <label htmlFor="founder-sender-email" className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
          <span>Your Email *</span>
          <input
            id="founder-sender-email"
            name="senderEmail"
            type="email"
            autoComplete="email"
            required
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="you@institution.edu"
            className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor="founder-organization" className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
          <span>University / Organization</span>
          <input
            id="founder-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Institution or team"
            className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
          />
        </label>

        <label htmlFor="founder-subject" className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
          <span>Subject *</span>
          <input
            id="founder-subject"
            name="subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Research collaboration, learning lab, or inquiry"
            className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
          />
        </label>
      </div>

      <label htmlFor="founder-message" className="block space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
        <span>Message *</span>
        <textarea
          id="founder-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message for Samia Islam Mahi..."
          className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2.5 text-sm text-[#F1F5F9]"
        />
      </label>

      {feedback && (
        <p
          className={`text-sm ${
            feedback.type === "success" ? "text-[#22D3EE]" : "text-red-400"
          }`}
        >
          {feedback.text}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <a
          href={`mailto:${FOUNDER_CONTENT.email}`}
          className="inline-flex items-center gap-2 text-xs text-[#22D3EE] hover:underline"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          Or email directly: {FOUNDER_CONTENT.email}
        </a>
        <button
          type="submit"
          disabled={submitting}
          className="btn-highlight inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm disabled:opacity-50"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
