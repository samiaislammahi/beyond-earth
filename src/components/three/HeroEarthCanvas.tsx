"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const EarthScene = dynamic(
  () => import("./EarthScene").then((mod) => mod.EarthScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[radial-gradient(circle_at_70%_45%,rgba(34,211,238,0.16),rgba(59,130,246,0.08)_38%,transparent_65%)]"
      />
    ),
  }
);

export function HeroEarthCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateFlags = () => {
      setReducedMotion(mqMotion.matches);
      setIsMobile(window.innerWidth < 768);
    };

    updateFlags();
    mqMotion.addEventListener("change", updateFlags);
    window.addEventListener("resize", updateFlags, { passive: true });
    return () => {
      mqMotion.removeEventListener("change", updateFlags);
      window.removeEventListener("resize", updateFlags);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <EarthScene reducedMotion={reducedMotion} isMobile={isMobile} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B18]/75 via-[#050B18]/35 to-[#050B18] lg:from-[#050B18]/45 lg:via-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/92 via-[#050B18]/60 to-transparent lg:from-[#050B18]/90 lg:via-[#050B18]/40" />
    </div>
  );
}
