"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExternalLink, Play, VolumeX } from "lucide-react";
import { isSafeHttpUrl, isValidYoutubeVideoId } from "@/lib/validations";

interface YoutubeWatchFrameProps {
  videoId: string;
  title: string;
  caption?: string;
  watchUrl: string;
  badgeText?: string;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Lazy-loaded glowing 16:9 YouTube frame.
 * Never autoplays with sound: starts ambient muted loop only when scrolled into view
 * and prefers-reduced-motion is off; otherwise renders click-to-load/play controls.
 */
export function YoutubeWatchFrame({
  videoId,
  title,
  caption,
  watchUrl,
  badgeText = "Spacesuit Engineering Video",
}: YoutubeWatchFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [userActivated, setUserActivated] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const hasValidVideoId = isValidYoutubeVideoId(videoId);
  const safeWatchUrl = isSafeHttpUrl(watchUrl) ? watchUrl : "https://www.youtube.com";
  const shouldMountIframe = hasValidVideoId && (inView || userActivated);
  // Muted ambient autoplay (mute=1 ensures ZERO autoplay with sound) when motion is allowed
  const autoplayParam = !reducedMotion || userActivated ? "1" : "0";
  const embedSrc = hasValidVideoId
    ? `https://www.youtube.com/embed/${videoId}?autoplay=${autoplayParam}&mute=1&loop=1&playlist=${videoId}&rel=0&modestbranding=1&playsinline=1`
    : "";

  return (
    <div ref={containerRef} className="space-y-4">
      <div className="glow-frame relative overflow-hidden rounded-2xl border border-[#22D3EE]/35 bg-[#0E1A33]/90 p-1.5 sm:p-2">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#050B18]">
          {shouldMountIframe ? (
            <iframe
              src={embedSrc}
              title={title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setUserActivated(true)}
              className="group relative flex h-full w-full flex-col items-center justify-center gap-3 bg-[#050B18] text-center p-6"
              aria-label={`Load video: ${title}`}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF7A45] text-[#050B18] shadow-lg transition-transform group-hover:scale-105">
                <Play className="h-7 w-7 fill-current ml-0.5" />
              </span>
              <span className="font-display text-base font-semibold text-[#F1F5F9]">
                {title}
              </span>
              <span className="text-xs text-[#94A3B8]">
                Click to load video (starts muted, no autoplay with sound)
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-2.5 text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#0E1A33]/80 px-3 py-1 text-xs font-medium text-[#22D3EE]">
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            Muted Playback · Unmute inside player
          </span>
          <span className="text-[#94A3B8]">{badgeText}</span>
        </div>
        <a
          href={safeWatchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:text-[#F1F5F9] transition-colors"
        >
          Watch on YouTube
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {caption && (
        <p className="px-1 text-sm leading-relaxed text-[#94A3B8]">{caption}</p>
      )}
    </div>
  );
}
