"use client";

import { Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";

function useYogyakartaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      try {
        const s = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(`${s} WIB`);
      } catch {
        setTime("UTC+7");
      }
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function SiteHeader() {
  const t = useTranslations("hero");
  const jogjaTime = useYogyakartaClock();

  /* Ultra-thin printed book marginalia (scrolls naturally — navigation lives in FloatingDock!) */
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3.5">
        <Link
          href="/"
          className="editorial-serif text-2xl tracking-tight text-[var(--color-foreground)]"
        >
          {PROFILE.shortName}
          <span className="italic text-[var(--color-accent-text)]">.</span>
          <span className="ml-3 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted-foreground)] sm:inline">
            {t("vol")}
          </span>
        </Link>

        <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted-foreground)] md:inline-flex">
          <Clock
            className="h-3 w-3 text-[var(--color-accent-text)]"
            aria-hidden="true"
          />
          {t("coords")}
          {jogjaTime ? ` · ${jogjaTime}` : ""}
        </span>

        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-foreground)]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          </span>
          <span className="hidden sm:inline">{t("badge")}</span>
          <span className="sm:hidden">Open to Internships</span>
        </span>
      </div>
    </header>
  );
}
