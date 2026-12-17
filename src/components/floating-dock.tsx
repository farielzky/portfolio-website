"use client";

import {
  ArrowDownToLine,
  Command,
  Moon,
  Sun,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { CommandPalette } from "@/components/command-palette";
import { useTheme } from "@/components/theme-provider";
import { PROFILE } from "@/data/portfolio";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const SECTION_IDS = ["identity", "work", "journey", "contact"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function FloatingDock({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("identity");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll-spy for live active section highlight in the bottom dock
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isDark = mounted && theme === "dark";

  const switchLocale = () => {
    const next: Locale = locale === "en" ? "id" : "en";
    router.replace(pathname, { locale: next });
  };

  const navItems: { id: SectionId; num: string; label: string; href: string }[] = [
    { id: "identity", num: "00", label: t("identity"), href: "/#identity" },
    { id: "work", num: "01", label: t("work"), href: "/#work" },
    { id: "journey", num: "02", label: t("experience"), href: "/#journey" },
    { id: "contact", num: "03", label: t("contact"), href: "/#contact" },
  ];

  const isWorkDetail = pathname.startsWith("/work/");

  return (
    <>
      <nav
        aria-label="Primary dock"
        className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-fit -translate-x-1/2 sm:bottom-5"
      >
        <div
          className="flex max-w-full items-center gap-0.5 rounded-full border border-[var(--color-border)] p-1 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:gap-1.5 sm:px-2 sm:py-1.5"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--color-surface-elevated) 88%, transparent)",
          }}
        >
          {/* Monogram Home Anchor */}
          <Link
            href="/"
            aria-label="Home"
            className="editorial-serif flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-background)] text-base text-[var(--color-foreground)] transition-colors hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] sm:h-9 sm:w-9 sm:text-lg"
          >
            <span>
              F<span className="italic text-[var(--color-accent-text)]">.</span>
            </span>
          </Link>

          <span
            className="mx-0.5 hidden h-4 w-px bg-[var(--color-border)] sm:inline-block"
            aria-hidden="true"
          />

          {/* Section Links (Identity hidden on <sm since F. anchors to top) */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {navItems.map((item) => {
              const isActive =
                (isWorkDetail && item.id === "work") ||
                (!isWorkDetail && activeSection === item.id);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${
                    item.id === "identity" ? "hidden sm:inline-flex" : "inline-flex"
                  } h-8 items-center gap-1.5 rounded-full px-2 text-[11px] transition-all sm:h-9 sm:px-3.5 sm:text-xs ${
                    isActive
                      ? "bg-[var(--color-foreground)] font-medium text-[var(--color-background)]"
                      : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
                  }`}
                >
                  <span
                    className={`hidden font-mono text-[9px] md:inline ${
                      isActive
                        ? "text-[var(--color-background)]/70"
                        : "text-[var(--color-accent-text)]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <span
            className="mx-0.5 h-4 w-px bg-[var(--color-border)]"
            aria-hidden="true"
          />

          {/* Controls: Language, Theme, Command Palette, Résumé */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={switchLocale}
              aria-label={
                locale === "en"
                  ? "Switch to Bahasa Indonesia"
                  : "Switch to English"
              }
              title={locale === "en" ? "Switch to ID" : "Switch to EN"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-transparent font-mono text-[10px] text-[var(--color-muted-foreground)] transition-colors hover:border-[var(--color-border)] hover:text-[var(--color-foreground)] sm:h-9 sm:w-9 sm:text-[11px]"
            >
              {locale === "en" ? "ID" : "EN"}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t("themeToPaper") : t("themeToBlack")}
              title={isDark ? t("themeToPaper") : t("themeToBlack")}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--color-accent-text)] transition-colors hover:border-[var(--color-border)] hover:bg-[var(--color-background)] sm:h-9 sm:w-9"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              title="Quick jump (Ctrl+K)"
              className="hidden h-9 cursor-pointer items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 font-mono text-[10px] text-[var(--color-muted-foreground)] transition-colors hover:border-[var(--color-foreground)] hover:text-[var(--color-foreground)] sm:inline-flex"
            >
              <Command
                className="h-3 w-3 text-[var(--color-accent-text)]"
                aria-hidden="true"
              />
              <span>K</span>
            </button>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              title={t("resume")}
              className="btn-editorial-primary inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium sm:h-9 sm:px-3.5"
            >
              <span className="hidden sm:inline">CV</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </nav>

      <CommandPalette
        locale={locale}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
      />
    </>
  );
}
