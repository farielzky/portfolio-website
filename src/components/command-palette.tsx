"use client";

import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Globe,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "@/components/theme-provider";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: "nav" | "project" | "resume" | "copy" | "theme" | "lang" | "external";
  run: () => void;
}

export function CommandPalette({
  locale,
  open,
  onOpenChange,
}: {
  locale: Locale;
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const isId = locale === "id";

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const close = () => onOpenChange(false);

    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: isId ? "Proyek & Studi Kasus" : "Projects & Case Studies",
      label: `${p.index} — ${p.title}`,
      hint: p.content[locale].categoryLabel,
      keywords: `${p.title} ${p.stack.join(" ")} ${p.content[locale].shortMeta}`,
      icon: "project",
      run: () => {
        close();
        router.push(`/work/${p.slug}`);
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-resume",
        group: isId ? "Aksi Cepat" : "Quick Actions",
        label: isId ? "Unduh CV / Résumé (PDF)" : "Download Résumé (PDF)",
        hint: "PDF",
        keywords: "resume cv pdf download hire",
        icon: "resume",
        run: () => {
          close();
          window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-email",
        group: isId ? "Aksi Cepat" : "Quick Actions",
        label: isId
          ? `Salin Email (${PROFILE.email})`
          : `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        keywords: "email copy contact mail gmail",
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopiedToast(true);
          window.setTimeout(() => {
            setCopiedToast(false);
            close();
          }, 700);
        },
      },
      {
        id: "act-theme",
        group: isId ? "Aksi Cepat" : "Quick Actions",
        label:
          theme === "dark"
            ? isId
              ? "Ganti ke tema Kertas (Terang)"
              : "Switch to Paper theme (Light)"
            : isId
              ? "Ganti ke tema Hitam (Gelap)"
              : "Switch to Black theme (Dark)",
        hint: theme === "dark" ? "Paper" : "Black",
        keywords: "theme dark light black paper mode toggle",
        icon: "theme",
        run: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: "act-lang",
        group: isId ? "Aksi Cepat" : "Quick Actions",
        label:
          locale === "en"
            ? "Ganti bahasa ke Bahasa Indonesia (ID)"
            : "Switch language to English (EN)",
        hint: locale === "en" ? "ID" : "EN",
        keywords: "language bahasa indonesia english en id locale",
        icon: "lang",
        run: () => {
          close();
          router.replace(pathname, { locale: locale === "en" ? "id" : "en" });
        },
      },
      {
        id: "act-github",
        group: isId ? "Tautan" : "Links",
        label: "GitHub (@farielzky)",
        hint: "External",
        keywords: "github code repos git",
        icon: "external",
        run: () => {
          close();
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: isId ? "Tautan" : "Links",
        label: "LinkedIn (/in/farielzaky)",
        hint: "External",
        keywords: "linkedin profile hr social",
        icon: "external",
        run: () => {
          close();
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-instagram",
        group: isId ? "Tautan" : "Links",
        label: `Instagram (${PROFILE.instagramHandle})`,
        hint: "External",
        keywords: "instagram ig social photo",
        icon: "external",
        run: () => {
          close();
          window.open(PROFILE.instagram, "_blank", "noopener,noreferrer");
        },
      },
    ];

    const navItems: PaletteItem[] = [
      {
        id: "nav-identity",
        group: isId ? "Navigasi" : "Navigate",
        label: isId ? "Profil & Stack Interaktif" : "Identity & Interactive Stack",
        keywords: "home hero identity about skills",
        icon: "nav",
        run: () => {
          close();
          router.push("/#identity");
        },
      },
      {
        id: "nav-work",
        group: isId ? "Navigasi" : "Navigate",
        label: isId ? "Pameran Proyek" : "Project Showcase",
        keywords: "work projects demos",
        icon: "nav",
        run: () => {
          close();
          router.push("/#work");
        },
      },
      {
        id: "nav-journey",
        group: isId ? "Navigasi" : "Navigate",
        label: isId ? "Perjalanan & Sertifikasi" : "Journey & Certifications",
        keywords: "experience journey lab assistant dicoding",
        icon: "nav",
        run: () => {
          close();
          router.push("/#journey");
        },
      },
      {
        id: "nav-github",
        group: isId ? "Navigasi" : "Navigate",
        label: isId ? "Aktivitas GitHub Langsung" : "Live GitHub Activity",
        keywords: "github live repos activity",
        icon: "nav",
        run: () => {
          close();
          router.push("/#github");
        },
      },
      {
        id: "nav-contact",
        group: isId ? "Navigasi" : "Navigate",
        label: isId ? "Formulir Kontak" : "Contact Form",
        keywords: "contact form email message",
        icon: "nav",
        run: () => {
          close();
          router.push("/#contact");
        },
      },
    ];

    return [...actionItems, ...projectItems, ...navItems];
  }, [isId, locale, onOpenChange, pathname, router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyNav = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  const renderIcon = (kind: PaletteItem["icon"]) => {
    const cls = "h-4 w-4 shrink-0 text-[var(--color-accent-text)]";
    switch (kind) {
      case "resume":
        return <ArrowDownToLine className={cls} aria-hidden="true" />;
      case "copy":
        return copiedToast ? (
          <Check className={cls} aria-hidden="true" />
        ) : (
          <Copy className={cls} aria-hidden="true" />
        );
      case "theme":
        return theme === "dark" ? (
          <Sun className={cls} aria-hidden="true" />
        ) : (
          <Moon className={cls} aria-hidden="true" />
        );
      case "lang":
        return <Globe className={cls} aria-hidden="true" />;
      case "external":
        return <ArrowUpRight className={cls} aria-hidden="true" />;
      default:
        return <ArrowRight className={cls} aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyNav}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--color-muted-foreground)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isId
                ? "Cari proyek, unduh CV, ganti tema, atau salin email..."
                : "Jump to a project, download résumé, toggle theme, or copy email..."
            }
            className="w-full bg-transparent text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close palette"
            className="cursor-pointer rounded-md p-1 text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-[var(--color-muted-foreground)]">
              {isId ? "Tidak ditemukan hasil." : "No matching commands."}
            </p>
          ) : (
            <ul role="listbox">
              {filtered.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-[var(--color-surface)] text-[var(--color-foreground)]"
                          : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-surface)]/60"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {renderIcon(item.icon)}
                        <span className="text-[var(--color-foreground)]">
                          {item.label}
                        </span>
                      </span>
                      {item.hint && (
                        <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer keyboard legend */}
        <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-surface)]/60 px-4 py-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" aria-hidden="true" />
            Fariel Quick Jump
          </span>
          <span>↑↓ navigate · ↵ select · esc close</span>
        </div>
      </div>
    </div>
  );
}
