"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { GlowCard } from "@/components/glow-card";
import { ProjectShowcaseStage } from "@/components/project-showcase-stage";
import { Reveal } from "@/components/reveal";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type FilterValue = "all" | ProjectCategory;

export function WorkIndexSection({ locale }: { locale: Locale }) {
  const t = useTranslations("work");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedSlug, setSelectedSlug] = useState<string>(PROJECTS[0].slug);

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const activeIndex = Math.max(
    0,
    filtered.findIndex((p) => p.slug === selectedSlug)
  );
  const activeProject = filtered[activeIndex] ?? filtered[0] ?? PROJECTS[0];
  const copy = activeProject.content[locale];

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    const nextList =
      next === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === next);
    if (nextList[0] && !nextList.some((p) => p.slug === selectedSlug)) {
      setSelectedSlug(nextList[0].slug);
    }
  };

  const stepProject = (delta: number) => {
    if (filtered.length <= 1) return;
    const nextIdx = (activeIndex + delta + filtered.length) % filtered.length;
    setSelectedSlug(filtered[nextIdx].slug);
  };

  const filterOptions: { value: FilterValue; label: string }[] = [
    { value: "all", label: t("filters.all") },
    { value: "mobile", label: t("filters.mobile") },
    { value: "web", label: t("filters.web") },
    { value: "ai", label: t("filters.ai") },
  ];

  return (
    <section id="work" className="scroll-mt-8 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          {/* Clean single-line editorial header (zero redundant slogan) */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="editorial-serif flex items-baseline gap-3 text-3xl text-[var(--color-foreground)] sm:text-4xl">
              <span className="font-mono text-xs text-[var(--color-accent-text)]">
                01
              </span>
              <span>{t("sectionName")}</span>
            </h2>

            <div
              className="flex flex-wrap gap-5 font-mono text-xs"
              role="group"
              aria-label="Filter projects"
            >
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleFilterChange(opt.value)}
                  aria-pressed={filter === opt.value}
                  className={`cursor-pointer border-b-2 pb-1 transition-colors ${filter === opt.value
                    ? "border-[var(--color-accent-text)] font-semibold text-[var(--color-foreground)]"
                    : "border-transparent text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
                    }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* EXHIBITION FLAT-FILE DRAWER: Left Folio Spine + Right Real Project Showcase */}
          <div className="relative border border-[var(--color-border)] bg-[var(--color-surface)]/45">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-2.5 font-mono text-xs text-[var(--color-accent-text)]"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 -top-2.5 font-mono text-xs text-[var(--color-accent-text)]"
            >
              +
            </span>

            <div className="grid lg:grid-cols-12">
              {/* LEFT: Archival Folio Selector Spine */}
              <div className="min-w-0 border-b border-[var(--color-border)] lg:col-span-4 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-muted-foreground)]">
                  <span>
                    {locale === "id" ? "ARSIP PROYEK" : "ARCHIVE FOLIOS"}
                  </span>
                  <span>
                    0{activeIndex + 1} / 0{filtered.length}
                  </span>
                </div>

                <div
                  className="flex overflow-x-auto lg:flex-col lg:divide-y lg:divide-[var(--color-border)]"
                  role="tablist"
                  aria-label="Select project folio"
                >
                  {filtered.map((project) => {
                    const isSelected = project.slug === activeProject.slug;
                    const pCopy = project.content[locale];

                    return (
                      <button
                        key={project.slug}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedSlug(project.slug)}
                        className={`group shrink-0 cursor-pointer border-r border-[var(--color-border)] px-5 py-4 text-left transition-all duration-300 lg:w-full lg:border-r-0 lg:py-6 ${
                          isSelected
                            ? "border-b-2 border-b-[var(--color-accent-text)] bg-[var(--color-foreground)] text-[var(--color-background)] lg:border-b-0"
                            : "hover:bg-[var(--color-background)]/75"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 font-mono text-[10px]">
                          <span
                            className={
                              isSelected
                                ? "text-[var(--color-background)]/75"
                                : "text-[var(--color-muted-foreground)]"
                            }
                          >
                            {project.index} · {pCopy.categoryLabel}
                          </span>
                          {project.tier === "flagship" && (
                            <span
                              className={`hidden text-[9px] uppercase tracking-wider lg:inline ${
                                isSelected
                                  ? "text-[var(--color-background)]/70"
                                  : "text-[var(--color-muted-foreground)]"
                              }`}
                            >
                              ★ {t("flagship")}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <p
                            className={`editorial-serif text-2xl transition-all duration-300 lg:text-3xl ${
                              isSelected
                                ? "translate-x-1 italic text-[var(--color-background)]"
                                : "text-[var(--color-foreground)] group-hover:translate-x-1 group-hover:text-[var(--color-accent-text)]"
                            }`}
                          >
                            {project.title}
                          </p>
                          <ArrowRight
                            className={`hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block ${
                              isSelected
                                ? "translate-x-0 text-[var(--color-background)] opacity-90"
                                : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:text-[var(--color-accent-text)] group-hover:opacity-70"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <p
                          className={`mt-1 hidden text-xs lg:block ${
                            isSelected
                              ? "text-[var(--color-background)]/75"
                              : "text-[var(--color-muted-foreground)]"
                          }`}
                        >
                          {pCopy.role}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: Smooth Animated Real Project Showcase + Description & Links */}
              <GlowCard className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-8">
                <div>
                  {/* Plate header + Prev/Next controls */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
                        PLATE {activeProject.index} — {activeProject.title}
                      </span>
                      <span className="hidden font-mono text-[10px] text-[var(--color-muted-foreground)] sm:inline">
                        · {copy.role}
                      </span>
                    </div>

                    {filtered.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepProject(-1)}
                          aria-label="Previous project"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] transition-colors hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)]"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepProject(1)}
                          aria-label="Next project"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] transition-colors hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)]"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* REAL ANIMATED PROJECT DISPLAY (No Simulation!) */}
                  <ProjectShowcaseStage
                    project={activeProject}
                    locale={locale}
                  />

                  {/* Clean Project Description & Highlights (smoothly animated!) */}
                  <div
                    key={activeProject.slug}
                    className="colophon-enter mt-6 grid gap-6 md:grid-cols-[1.15fr_0.85fr]"
                  >
                    <div>
                      <h3 className="editorial-serif text-4xl text-[var(--color-foreground)]">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                        {copy.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[var(--color-border)] pt-3 text-xs leading-relaxed text-[var(--color-foreground)] md:border-l md:border-t-0 md:pl-5 md:pt-0">
                      {copy.myRole.slice(0, 2).map((point) => (
                        <li key={point} className="flex gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack & Direct Links */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--color-border)] bg-[var(--color-background)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-muted-foreground)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)]"
                    >
                      <span>{t("code")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      href={`/work/${activeProject.slug}`}
                      className="btn-editorial-primary inline-flex min-h-10 items-center gap-2 px-4 py-2 text-xs font-medium"
                    >
                      <span>{t("readCaseStudy")}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </GlowCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
