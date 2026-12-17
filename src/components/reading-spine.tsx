"use client";

import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";

const TICKS = [
  { id: "identity", num: "00" },
  { id: "work", num: "01" },
  { id: "journey", num: "02" },
  { id: "contact", num: "03" },
];

export function ReadingSpine() {
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
    >
      <span
        className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--color-muted-foreground)]"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        VOL. 01 — FARIEL
      </span>

      <div className="relative h-36 w-px bg-[var(--color-border)]">
        <div
          className="absolute left-0 top-0 w-px bg-[var(--color-accent-text)] transition-[height] duration-150"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="flex flex-col items-center gap-1.5 font-mono text-[9px] text-[var(--color-muted-foreground)]">
        {TICKS.map((t, idx) => {
          const threshold = idx / (TICKS.length - 1);
          const passed = progress >= threshold - 0.12;
          return (
            <span
              key={t.id}
              className={
                passed
                  ? "text-[var(--color-accent-text)]"
                  : "opacity-45"
              }
            >
              {t.num}
            </span>
          );
        })}
      </div>
    </aside>
  );
}
