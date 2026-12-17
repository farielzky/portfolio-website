import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProjectShowcaseStage } from "@/components/project-showcase-stage";
import { PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PROJECTS.map((project) => ({ locale, slug: project.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const resolvedLocale: Locale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const copy = project.content[resolvedLocale];

  return {
    title: project.title,
    description: copy.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "caseStudy" });
  const copy = project.content[locale];

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-5xl px-6 pb-24 pt-10">
      {/* Top breadcrumb & folio */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t("backToWork")}
        </Link>
        <span className="editorial-caption">
          {t("label")} — {project.index} / {project.year}
        </span>
      </div>

      {/* Hero Header */}
      <header className="pt-12">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
          {copy.categoryLabel}
        </p>
        <h1 className="editorial-display mt-3">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-muted-foreground)] sm:text-xl">
          {copy.tagline}
        </p>

        {/* Metadata Ledger */}
        <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[var(--color-border)] py-6 sm:grid-cols-4">
          <div>
            <dt className="editorial-caption">{t("role")}</dt>
            <dd className="mt-1.5 text-sm font-medium text-[var(--color-foreground)]">
              {copy.role}
            </dd>
          </div>
          <div>
            <dt className="editorial-caption">{t("team")}</dt>
            <dd className="mt-1.5 text-sm text-[var(--color-foreground)]">
              {copy.team}
            </dd>
          </div>
          <div>
            <dt className="editorial-caption">{t("category")}</dt>
            <dd className="mt-1.5 text-sm text-[var(--color-foreground)]">
              {copy.categoryLabel}
            </dd>
          </div>
          <div>
            <dt className="editorial-caption">{t("links")}</dt>
            <dd className="mt-1.5 flex flex-wrap gap-3 text-sm">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--color-accent-text)] hover:underline"
              >
                {t("viewRepo")}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>

        {/* Stack pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="editorial-caption mr-2">{t("stack")}:</span>
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-3 py-1 font-mono text-[11px] text-[var(--color-foreground)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Real Project Gallery Showcase */}
      <section className="mt-12" aria-label={t("interactiveDemo")}>
        <p className="editorial-caption mb-4">{t("interactiveDemo")}</p>
        <ProjectShowcaseStage project={project} locale={locale} expanded />
      </section>

      {/* Editorial Body Sections */}
      <div className="mt-16 space-y-14">
        {/* 01 Problem */}
        <section className="grid gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[220px_1fr]">
          <h2 className="editorial-caption pt-1.5">{t("sections.problem")}</h2>
          <p className="text-[17px] leading-relaxed text-[var(--color-foreground)]">
            {copy.problem}
          </p>
        </section>

        {/* 02 My Role */}
        <section className="grid gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[220px_1fr]">
          <h2 className="editorial-caption pt-1.5">{t("sections.role")}</h2>
          <ul className="space-y-3 text-[16px] leading-relaxed text-[var(--color-muted-foreground)]">
            {copy.myRole.map((point) => (
              <li key={point} className="flex gap-3">
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 Process */}
        <section className="grid gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[220px_1fr]">
          <h2 className="editorial-caption pt-1.5">{t("sections.process")}</h2>
          <ol className="space-y-4">
            {copy.process.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-mono text-xs text-[var(--color-accent-text)]">
                  0{i + 1}
                </span>
                <p className="text-[16px] leading-relaxed text-[var(--color-muted-foreground)]">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 04 Features */}
        <section className="grid gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[220px_1fr]">
          <h2 className="editorial-caption pt-1.5">{t("sections.features")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {copy.features.map((feat) => (
              <div
                key={feat.name}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/50 p-5"
              >
                <h3 className="editorial-serif text-2xl text-[var(--color-foreground)]">
                  {feat.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Decisions */}
        <section className="grid gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[220px_1fr]">
          <h2 className="editorial-caption pt-1.5">{t("sections.decisions")}</h2>
          <div className="space-y-6">
            {copy.decisions.map((decision) => (
              <div
                key={decision.title}
                className="border-l-2 border-[var(--color-accent)] pl-5"
              >
                <h3 className="editorial-serif text-2xl text-[var(--color-foreground)]">
                  {decision.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-muted-foreground)]">
                  {decision.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 Outcome & Next Steps */}
        <section className="grid gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[220px_1fr]">
          <h2 className="editorial-caption pt-1.5">{t("sections.outcome")}</h2>
          <div>
            <p className="text-[16px] leading-relaxed text-[var(--color-foreground)]">
              {copy.outcome}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--color-muted-foreground)]">
              {copy.nextSteps.map((next) => (
                <li key={next} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{next}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Next Project Link */}
      <div className="mt-20 border-t border-[var(--color-border)] pt-10">
        <p className="editorial-caption">{t("nextProject")}</p>
        <Link
          href={`/work/${nextProject.slug}`}
          className="group mt-3 flex items-center justify-between gap-4"
        >
          <span className="editorial-h2 transition-colors group-hover:italic group-hover:text-[var(--color-accent-text)]">
            {nextProject.index} — {nextProject.title}
          </span>
          <ArrowRight
            className="h-7 w-7 text-[var(--color-muted-foreground)] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[var(--color-accent-text)]"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
