"use client";

import { useState } from "react";
import {
  BookOpen,
  Building2,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Search,
} from "lucide-react";
import { NASA_CONNECT_CONTENT, type NasaResearcher } from "@/data/nasa-connect";
import { TiltGlowCard } from "@/components/ui/TiltGlowCard";

export function NasaConnectClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState<string>("All");
  const [selectedResearcher, setSelectedResearcher] = useState<NasaResearcher>(
    NASA_CONNECT_CONTENT.researchers[0]
  );

  // Email template builder fields
  const [yourName, setYourName] = useState("");
  const [researchTopic, setResearchTopic] = useState(
    NASA_CONNECT_CONTENT.researchers[0].researchTopics[0]
  );
  const [university, setUniversity] = useState("");
  const [country, setCountry] = useState("");
  const [profileLink, setProfileLink] = useState("");
  const [copied, setCopied] = useState(false);

  const teams = [
    "All",
    ...Array.from(new Set(NASA_CONNECT_CONTENT.researchers.map((r) => r.team))),
  ];

  const filtered = NASA_CONNECT_CONTENT.researchers.filter((r) => {
    const matchesTeam = teamFilter === "All" || r.team === teamFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.roleOrFocus.toLowerCase().includes(q) ||
      r.team.toLowerCase().includes(q) ||
      r.researchTopics.some((t) => t.toLowerCase().includes(q));
    return matchesTeam && matchesQuery;
  });

  const composedEmail = `Dear ${
    selectedResearcher.id === "grc-stem-engagement"
      ? "NASA Glenn Office of STEM Engagement Team"
      : selectedResearcher.name
  },

My name is ${yourName || "[Your Name]"}, and I am a student/researcher interested in advanced materials, textile science, and aerospace applications.

I recently explored your research on ${
    researchTopic || "[Specific Research Topic]"
  } at NASA Glenn Research Center.

I would be grateful if you could share any publicly available research resources or guidance relevant to my academic interests.

Thank you for your time and consideration.

Best regards,
${yourName || "[Your Name]"}
${university || "[University / Institution]"}
${country || "[Country]"}
${profileLink || "[Professional Profile Link]"}`;

  async function handleCopyTemplate() {
    try {
      await navigator.clipboard.writeText(composedEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const helper = document.createElement("textarea");
        helper.value = composedEmail;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(helper);
        setCopied(ok);
        if (ok) setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  }

  function handleSelectForEmail(researcher: NasaResearcher) {
    setSelectedResearcher(researcher);
    setResearchTopic(researcher.researchTopics[0] ?? "space materials");
    const el = document.getElementById("email-template-generator");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const mailtoHref = `mailto:${selectedResearcher.email}?subject=${encodeURIComponent(
    `Academic Research Inquiry — ${researchTopic || "Space Materials & Textiles"}`
  )}&body=${encodeURIComponent(composedEmail)}`;

  return (
    <div className="space-y-14">
      {/* Directory Search & Filter */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              Verified Public Directory (nasa.gov)
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F1F5F9]">
              3. NASA Glenn Researcher &amp; Facility Directory
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                id="nasa-directory-search"
                name="nasaDirectorySearch"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search researcher or topic..."
                aria-label="Search NASA Glenn researchers"
                className="w-full sm:w-64 rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/80 py-2 pl-9 pr-3 text-sm text-[#F1F5F9] placeholder:text-[#94A3B8]"
              />
            </div>

            <select
              id="nasa-team-filter"
              name="nasaTeamFilter"
              aria-label="Filter by NASA Glenn team"
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/80 px-3.5 py-2 text-sm text-[#F1F5F9]"
            >
              {teams.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((researcher) => (
            <TiltGlowCard key={researcher.id} className="h-full p-6">
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                      {researcher.team}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                      {researcher.name}
                    </h3>
                    <p className="text-sm font-medium text-[#3B82F6]">
                      {researcher.roleOrFocus}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                      <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {researcher.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {researcher.researchTopics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-[#3B82F6]/25 bg-[#050B18]/75 px-2.5 py-1 text-[11px] text-[#94A3B8]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-1.5 border-t border-[#3B82F6]/15 pt-3 text-xs">
                    <p className="flex items-center gap-1.5 font-semibold text-[#22D3EE]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Official Links & Publications
                    </p>
                    <a
                      href={researcher.officialPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#F1F5F9] hover:text-[#22D3EE] transition-colors"
                    >
                      <span className="truncate">{researcher.officialPageLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                    {researcher.publications.map((pub) => (
                      <a
                        key={pub.url}
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-1 text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
                      >
                        <span className="line-clamp-2">
                          [{pub.year}] {pub.title}
                        </span>
                        <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#3B82F6]/20 pt-3">
                  <div className="space-y-1 text-xs">
                    <p className="flex items-center gap-1.5 text-[#F1F5F9] break-all">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                      <span>{researcher.email}</span>
                    </p>
                    {researcher.phone && (
                      <p className="flex items-center gap-1.5 text-[#94A3B8]">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                        <span>{researcher.phone}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectForEmail(researcher)}
                    className="btn-highlight w-full rounded-xl px-4 py-2.5 text-xs"
                  >
                    Email Researcher
                  </button>
                </div>
              </div>
            </TiltGlowCard>
          ))}
        </div>

        <p className="text-xs text-[#94A3B8]">
          Responsible Outreach Rule: Only officially published professional NASA
          contacts from <code className="text-[#22D3EE]">nasa.gov</code> are
          listed. Private direct messaging is intentionally excluded.
        </p>
      </section>

      {/* 4. Interactive Email Template with Copy Button */}
      <section
        id="email-template-generator"
        className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B82F6]/20 pb-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              4. Prepared Outreach Template
            </span>
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
              Academic Inquiry Email Builder
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              Customize your details below and copy the template or open it in
              your email client.
            </p>
          </div>
          <span className="rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3.5 py-2 text-xs text-[#F1F5F9]">
            To: <strong className="text-[#22D3EE]">{selectedResearcher.email}</strong>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 grid gap-3.5">
            <label htmlFor="email-target-contact" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Target Official Contact</span>
              <select
                id="email-target-contact"
                name="targetOfficialContact"
                value={selectedResearcher.id}
                onChange={(e) => {
                  const found = NASA_CONNECT_CONTENT.researchers.find(
                    (r) => r.id === e.target.value
                  );
                  if (found) {
                    setSelectedResearcher(found);
                    setResearchTopic(found.researchTopics[0] ?? "");
                  }
                }}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              >
                {NASA_CONNECT_CONTENT.researchers.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.email})
                  </option>
                ))}
              </select>
            </label>

            <label htmlFor="email-your-name" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Your Name</span>
              <input
                id="email-your-name"
                name="emailYourName"
                type="text"
                value={yourName}
                onChange={(e) => setYourName(e.target.value)}
                placeholder="e.g. Samia Islam Mahi"
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>

            <label htmlFor="email-research-topic" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Specific Research Topic</span>
              <input
                id="email-research-topic"
                name="emailResearchTopic"
                type="text"
                value={researchTopic}
                onChange={(e) => setResearchTopic(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label htmlFor="email-university" className="space-y-1 text-xs text-[#94A3B8]">
                <span>University / Institution</span>
                <input
                  id="email-university"
                  name="emailUniversity"
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="e.g. BUTEX"
                  className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
                />
              </label>
              <label htmlFor="email-country" className="space-y-1 text-xs text-[#94A3B8]">
                <span>Country</span>
                <input
                  id="email-country"
                  name="emailCountry"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Bangladesh"
                  className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
                />
              </label>
            </div>

            <label htmlFor="email-profile-link" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Professional Profile Link</span>
              <input
                id="email-profile-link"
                name="emailProfileLink"
                type="url"
                value={profileLink}
                onChange={(e) => setProfileLink(e.target.value)}
                placeholder="https://www.linkedin.com/in/..."
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <pre className="flex-1 whitespace-pre-wrap rounded-2xl border border-[#3B82F6]/25 bg-[#050B18] p-5 font-sans text-xs sm:text-sm leading-relaxed text-[#F1F5F9]">
              {composedEmail}
            </pre>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="btn-highlight inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied to Clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Email Template
                  </>
                )}
              </button>
              <a
                href={mailtoHref}
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold"
              >
                <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                Compose in Email App
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
