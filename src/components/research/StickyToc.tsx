"use client";

import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";

interface TocItem {
  readonly id: string;
  readonly label: string;
}

export function MobileStickyToc({ items }: { items: readonly TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-[69px] z-30 rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/95 p-3 backdrop-blur-lg lg:hidden">
      <label
        htmlFor="mobile-toc-select"
        className="flex items-center justify-between gap-2 text-xs font-semibold text-[#22D3EE]"
      >
        <span className="inline-flex items-center gap-2 shrink-0">
          <ListTree className="h-4 w-4 shrink-0" aria-hidden="true" />
          Section:
        </span>
        <select
          id="mobile-toc-select"
          name="mobile-toc-select"
          aria-label="Jump to proposal section"
          value={activeId}
          onChange={(e) => {
            const target = document.getElementById(e.target.value);
            if (target) {
              target.scrollIntoView({ behavior: "smooth" });
              setActiveId(e.target.value);
            }
          }}
          className="min-w-0 flex-1 max-w-[230px] truncate rounded-lg border border-[#3B82F6]/30 bg-[#050B18] px-2.5 py-1.5 text-xs text-[#F1F5F9]"
        >
          {items.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export function DesktopStickyToc({ items }: { items: readonly TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
      <nav
        aria-label="Proposal Table of Contents"
        className="max-h-[calc(100vh-7rem)] overflow-y-auto glass-card rounded-2xl p-4 space-y-1.5"
      >
        <p className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#22D3EE] border-b border-[#3B82F6]/20">
          <ListTree className="h-3.5 w-3.5" aria-hidden="true" />
          Table of Contents
        </p>
        <ul className="space-y-0.5">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block rounded-lg px-2.5 py-1.5 text-xs leading-snug transition-colors ${
                    isActive
                      ? "bg-[#3B82F6]/25 font-semibold text-[#22D3EE] border-l-2 border-[#22D3EE]"
                      : "text-[#94A3B8] hover:bg-[#050B18]/60 hover:text-[#F1F5F9]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
