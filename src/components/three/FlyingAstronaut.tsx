"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { type MouseEvent } from "react";

/**
 * Hero orbital EVA astronaut ("Novochari") animation layered smoothly over the 3D Earth canvas.
 * - Multi-axis weightless trajectory + articulated limb drift + animated thruster plumes.
 * - Respects `prefers-reduced-motion: reduce` by pausing continuous loops cleanly.
 * - Strictly avoids `#FF7A45` (reserved exclusively for action buttons).
 */
export function FlyingAstronaut({
  compact = false,
  variant = "default",
}: {
  compact?: boolean;
  variant?: "default" | "compact" | "footer" | "footer-bg";
}) {
  const prefersReducedMotion = useReducedMotion();
  const isCompact = compact || variant === "compact";
  const isFooter = variant === "footer";
  const isFooterBg = variant === "footer-bg";

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });
  const offsetX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const offsetY = useTransform(smoothY, [-1, 1], [-10, 10]);

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-hidden="true"
      className={`relative flex w-full select-none items-center justify-center ${
        isFooterBg
          ? "h-full min-h-[260px] overflow-hidden"
          : isFooter
            ? "h-[195px] overflow-hidden sm:h-[215px]"
            : isCompact
              ? "h-[195px] overflow-visible sm:h-[225px] lg:h-[235px]"
              : "h-[230px] overflow-visible sm:h-[270px] lg:h-[440px]"
      }`}
    >
      {/* Orbital Reticle & Shooting Stars Stage */}
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="astroOrbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#050B18" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="meteorStreak" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F1F5F9" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <circle cx="210" cy="210" r="180" fill="url(#astroOrbGlow)" />

        {/* Dashed Aerospace Flight Arc */}
        <motion.ellipse
          cx="210"
          cy="215"
          rx="185"
          ry="82"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1"
          strokeOpacity="0.28"
          strokeDasharray="6 9"
          transform="rotate(-18 210 215)"
          animate={
            prefersReducedMotion
              ? undefined
              : { strokeDashoffset: [0, -60] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        />

        {/* Secondary Counter-Rotating Orbit Ellipse */}
        <motion.ellipse
          cx="210"
          cy="215"
          rx="148"
          ry="64"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1"
          strokeOpacity="0.24"
          strokeDasharray="3 7"
          transform="rotate(24 210 215)"
          animate={
            prefersReducedMotion
              ? undefined
              : { strokeDashoffset: [0, 48] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
        />

        {/* Shooting Star Streaks */}
        {!prefersReducedMotion && (
          <>
            <motion.line
              x1="40"
              y1="95"
              x2="115"
              y2="68"
              stroke="url(#meteorStreak)"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ opacity: 0, x: -40, y: 15 }}
              animate={{
                opacity: [0, 0.9, 0],
                x: [-40, 260],
                y: [15, -90],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: "easeOut",
              }}
            />
            <motion.line
              x1="70"
              y1="330"
              x2="130"
              y2="306"
              stroke="url(#meteorStreak)"
              strokeWidth="1.3"
              strokeLinecap="round"
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{
                opacity: [0, 0.75, 0],
                x: [-20, 240],
                y: [10, -85],
              }}
              transition={{
                duration: 2.6,
                delay: 2.4,
                repeat: Infinity,
                repeatDelay: 5.8,
                ease: "easeOut",
              }}
            />
          </>
        )}
      </svg>

      {/* Weightless Gliding Astronaut Container */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: offsetX, y: offsetY }}
        className="pointer-events-none relative flex items-center justify-center"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : isFooterBg
                ? {
                    x: [-130, 50, 110, -35, -130],
                    y: [18, -24, 6, 24, 18],
                    rotate: [-12, 4, -3, -14, -12],
                    scale: [0.92, 1.05, 0.98, 0.9, 0.92],
                  }
                : isFooter
                  ? {
                      x: [-24, 22, 10, -18, -24],
                      y: [10, -14, -6, 12, 10],
                      rotate: [-10, 4, -2, -12, -10],
                      scale: [0.96, 1.04, 1, 0.96, 0.96],
                    }
                  : {
                      x: [-10, 14, 6, -14, -10],
                      y: [10, -18, -8, 12, 10],
                      rotate: [-8, 3, -2, -10, -8],
                      scale: [0.98, 1.03, 1, 0.97, 0.98],
                    }
          }
          transition={{
            duration: isFooterBg ? 18 : isFooter ? 11 : 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          {/* Ambient Cyan Thruster Halo Behind Suit */}
          <div className="absolute left-4 top-1/2 -z-10 h-24 w-24 -translate-y-1/2 rounded-full bg-[#22D3EE]/18 blur-2xl" />

          <svg
            viewBox="0 0 310 260"
            className={`drop-shadow-[0_18px_36px_rgba(34,211,238,0.28)] ${
              isFooterBg
                ? "h-[200px] w-[240px] sm:h-[245px] sm:w-[294px] lg:h-[270px] lg:w-[324px]"
                : isFooter
                  ? "h-[168px] w-[202px] sm:h-[184px] sm:w-[220px]"
                  : isCompact
                    ? "h-[170px] w-[204px] sm:h-[196px] sm:w-[235px] lg:h-[212px] lg:w-[254px]"
                    : "h-[190px] w-[228px] sm:h-[230px] sm:w-[275px] lg:h-[310px] lg:w-[370px]"
            }`}
          >
            <defs>
              <linearGradient id="suitShellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
              <linearGradient id="suitShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
              <linearGradient id="visorDeepGrad" x1="15%" y1="10%" x2="90%" y2="90%">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="32%" stopColor="#1D4ED8" />
                <stop offset="72%" stopColor="#091534" />
                <stop offset="100%" stopColor="#050B18" />
              </linearGradient>
              <linearGradient id="plumeGrad" x1="100%" y1="50%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#22D3EE" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="tetherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* Safety Umbilical Tether Sweeping Toward Earth Orbit */}
            <motion.path
              d="M 88 158 C 46 184, 34 220, 8 248"
              fill="none"
              stroke="url(#tetherGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {!prefersReducedMotion && (
              <motion.path
                d="M 88 158 C 46 184, 34 220, 8 248"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="8 24"
                animate={{ strokeDashoffset: [32, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              />
            )}

            {/* PLSS Jet Thruster Plumes */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.55, 1, 0.55], scaleX: [0.85, 1.18, 0.85] }
              }
              style={{ transformOrigin: "84px 104px" }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 84 96 L 26 86 L 26 112 L 84 106 Z"
                fill="url(#plumeGrad)"
              />
              <path
                d="M 80 124 L 34 120 L 34 138 L 80 132 Z"
                fill="url(#plumeGrad)"
              />
            </motion.g>

            {/* Trailing Right Arm (Behind Torso) */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [-4, 5, -4] }
              }
              style={{ transformOrigin: "148px 104px" }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 142 100 C 128 118, 114 132, 102 142"
                fill="none"
                stroke="url(#suitShadowGrad)"
                strokeWidth="19"
                strokeLinecap="round"
              />
              {/* Glove */}
              <circle cx="99" cy="145" r="9.5" fill="#CBD5E1" stroke="#3B82F6" strokeWidth="2" />
            </motion.g>

            {/* Back Leg (Trailing) */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [4, -6, 4] }
              }
              style={{ transformOrigin: "118px 160px" }}
              transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 118 158 C 96 184, 78 202, 56 214"
                fill="none"
                stroke="url(#suitShadowGrad)"
                strokeWidth="23"
                strokeLinecap="round"
              />
              {/* Knee restraint band */}
              <path
                d="M 90 183 L 101 196"
                stroke="#3B82F6"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Boot */}
              <rect
                x="38"
                y="204"
                width="27"
                height="16"
                rx="7"
                transform="rotate(-24 51 212)"
                fill="#E2E8F0"
                stroke="#3B82F6"
                strokeWidth="2"
              />
            </motion.g>

            {/* PLSS Portable Life Support Backpack */}
            <g transform="rotate(-22 108 115)">
              <rect
                x="78"
                y="72"
                width="36"
                height="68"
                rx="11"
                fill="#CBD5E1"
                stroke="#3B82F6"
                strokeWidth="2"
              />
              <rect x="84" y="82" width="10" height="42" rx="3" fill="#0E1A33" />
              <line x1="86" y1="92" x2="92" y2="92" stroke="#22D3EE" strokeWidth="1.8" />
              <line x1="86" y1="100" x2="92" y2="100" stroke="#22D3EE" strokeWidth="1.8" />
              <line x1="86" y1="108" x2="92" y2="108" stroke="#3B82F6" strokeWidth="1.8" />
              {/* PLSS Telemetry Antenna & Pulsing Beacon */}
              <line x1="88" y1="72" x2="88" y2="54" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
              <motion.circle
                cx="88"
                cy="52"
                r="4"
                fill="#22D3EE"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.4, 1, 0.4], scale: [0.85, 1.35, 0.85] }
                }
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </g>

            {/* Upper Torso (Hard Upper Torso / HUT & Ortho-Fabric Outer Shell) */}
            <g transform="rotate(-24 142 126)">
              <rect
                x="110"
                y="84"
                width="58"
                height="74"
                rx="22"
                fill="url(#suitShellGrad)"
                stroke="#3B82F6"
                strokeWidth="2.2"
              />
              {/* Display & Control Module (DCM) on Chest */}
              <rect
                x="126"
                y="102"
                width="28"
                height="24"
                rx="5"
                fill="#0E1A33"
                stroke="#22D3EE"
                strokeWidth="1.6"
              />
              <circle cx="135" cy="111" r="3" fill="#22D3EE" />
              <circle cx="145" cy="111" r="3" fill="#3B82F6" />
              <rect x="132" y="118" width="16" height="3" rx="1.5" fill="#94A3B8" />
              {/* Restraint Belt */}
              <rect x="110" y="138" width="58" height="7" rx="3.5" fill="#3B82F6" />
              <rect x="134" y="137" width="10" height="9" rx="2" fill="#22D3EE" />
            </g>

            {/* Front Leg */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [-5, 5, -5] }
              }
              style={{ transformOrigin: "130px 164px" }}
              transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 130 164 C 122 192, 108 214, 88 228"
                fill="none"
                stroke="url(#suitShellGrad)"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <path
                d="M 110 198 L 122 206"
                stroke="#22D3EE"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Front Boot */}
              <rect
                x="69"
                y="220"
                width="29"
                height="17"
                rx="7.5"
                transform="rotate(-14 83 228)"
                fill="#F8FAFC"
                stroke="#22D3EE"
                strokeWidth="2"
              />
            </motion.g>

            {/* Helmet & Reflective Aerospace Visor */}
            <g transform="rotate(-14 166 76)">
              {/* Helmet Neck Ring */}
              <ellipse
                cx="154"
                cy="98"
                rx="21"
                ry="8"
                fill="#94A3B8"
                stroke="#22D3EE"
                strokeWidth="2"
              />
              {/* Outer Helmet Dome */}
              <circle
                cx="166"
                cy="74"
                r="31"
                fill="url(#suitShellGrad)"
                stroke="#CBD5E1"
                strokeWidth="2"
              />
              {/* Panoramic Visor */}
              <ellipse
                cx="175"
                cy="75"
                rx="22"
                ry="19"
                fill="url(#visorDeepGrad)"
                stroke="#22D3EE"
                strokeWidth="2"
              />
              {/* Visor Star & Horizon Reflections */}
              <path
                d="M 163 64 Q 176 58 188 67"
                fill="none"
                stroke="#E0F2FE"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.75"
              />
              <circle cx="184" cy="79" r="2.2" fill="#E0F2FE" opacity="0.85" />
              <circle cx="169" cy="83" r="1.4" fill="#22D3EE" opacity="0.9" />
            </g>

            {/* Reaching Front Arm (Holding Holographic Coated Fabric Sample) */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [5, -6, 5] }
              }
              style={{ transformOrigin: "160px 110px" }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 156 108 C 180 118, 200 112, 218 96"
                fill="none"
                stroke="url(#suitShellGrad)"
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Wrist & Glove */}
              <path
                d="M 207 101 L 214 109"
                stroke="#22D3EE"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle
                cx="222"
                cy="92"
                r="10"
                fill="#F8FAFC"
                stroke="#22D3EE"
                strokeWidth="2"
              />
            </motion.g>

            {/* Hovering Holographic Woven Textile Grid Specimen Ahead of Glove */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [-5, 6, -5], opacity: [0.8, 1, 0.8] }
              }
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect
                x="234"
                y="62"
                width="42"
                height="42"
                rx="8"
                transform="rotate(14 255 83)"
                fill="#0E1A33"
                fillOpacity="0.72"
                stroke="#22D3EE"
                strokeWidth="1.6"
              />
              {/* Woven fiber warp/weft hologram lines */}
              <g transform="rotate(14 255 83)" stroke="#22D3EE" strokeWidth="1" opacity="0.85">
                <line x1="242" y1="72" x2="268" y2="72" />
                <line x1="242" y1="82" x2="268" y2="82" />
                <line x1="242" y1="92" x2="268" y2="92" />
                <line x1="246" y1="68" x2="246" y2="96" stroke="#3B82F6" />
                <line x1="255" y1="68" x2="255" y2="96" stroke="#3B82F6" />
                <line x1="264" y1="68" x2="264" y2="96" stroke="#3B82F6" />
              </g>
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
