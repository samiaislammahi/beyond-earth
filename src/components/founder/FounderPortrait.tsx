"use client";

import { useState } from "react";
import { FOUNDER_CONTENT } from "@/data/founder";

export function FounderPortrait() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="glass-card relative overflow-hidden rounded-3xl p-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#22D3EE]/30 bg-[#050B18]">
        {!imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/images/founder.jpg"
            alt={`${FOUNDER_CONTENT.name} — ${FOUNDER_CONTENT.roleTitle}`}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-between bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.22),#050B18_72%)] p-6 text-center">
            <span className="rounded-full border border-[#22D3EE]/35 bg-[#0E1A33]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              Founder Profile
            </span>

            <div className="flex flex-col items-center gap-4">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#22D3EE]/60 bg-[#0E1A33] shadow-[0_0_35px_-8px_rgba(34,211,238,0.55)]">
                <span className="font-display text-3xl font-bold tracking-wider text-[#F1F5F9]">
                  SIM
                </span>
              </div>
              <div className="space-y-1">
                <p className="font-display text-xl font-bold text-[#F1F5F9]">
                  {FOUNDER_CONTENT.name}
                </p>
                <p className="text-xs font-medium text-[#22D3EE]">
                  B.Sc. Textile Engineering Student
                </p>
                <p className="text-[11px] text-[#94A3B8]">
                  BUTEX · Jhenaidah Textile Engineering College
                </p>
              </div>
            </div>

            <p className="text-[11px] text-[#94A3B8]">
              Place portrait photo at{" "}
              <code className="text-[#22D3EE]">public/images/founder.jpg</code>{" "}
              to display portrait
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
