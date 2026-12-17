"use client";

import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  RotateCw,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/social-icons";
import { StudioDeskBand } from "@/components/studio-desk-band";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export function HeroSection({ locale }: { locale: Locale }) {
  const t = useTranslations("hero");
  const rotatingWords = t.raw("rotatingWords") as string[];
  const [wordIndex, setWordIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || rotatingWords.length <= 1) return;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [rotatingWords.length]);

  return (
    <section id="identity" aria-labelledby="hero-heading" className="scroll-mt-6">
      <div className="mx-auto max-w-6xl px-6">
        {/* EDITORIAL MONOGRAPH COVER: Sculptural Name Masthead + Pinned Polaroid + Vertical Specimen Strip */}
        <div className="grid items-center gap-10 pb-12 pt-10 lg:grid-cols-[1fr_248px_175px] lg:gap-8 lg:pt-14">
          {/* Col 1: Sculptural Editorial Masthead */}
          <div>
            {/* Subtle full-name catalog line */}
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted-foreground)]">
              <span className="text-[var(--color-foreground)]">
                {PROFILE.fullName}
              </span>
              <span aria-hidden="true" className="text-[var(--color-accent-text)]">
                /
              </span>
              <span>UPN &ldquo;Veteran&rdquo; Yogyakarta</span>
            </div>

            {/* Asymmetric Two-Line Sculptural Monograph Name Lockup */}
            <h1 id="hero-heading" className="editorial-serif select-none">
              {/* Row 1: Upright oversized First Name + Inline Editorial Role Seal */}
              <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="text-[clamp(4.1rem,9.2vw,7.6rem)] leading-[0.88] tracking-[-0.03em] text-[var(--color-foreground)]">
                  Fariel
                </span>
                <span className="inline-flex items-center gap-2 border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-foreground)] shadow-2xs sm:text-[11px]">
                  <svg
                    viewBox="0 0 16 16"
                    className="editorial-seal h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 1v14M1 8h14M3.05 3.05l9.9 9.9M12.95 3.05l-9.9 9.9"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>{t("rolePill")}</span>
                </span>
              </span>

              {/* Row 2: Indented Italic Botanical-Sage Surname + Extending Architectural Rule */}
              <span className="mt-1 flex items-center gap-5 pl-6 sm:pl-14">
                <span className="italic text-[clamp(4.1rem,9.2vw,7.6rem)] leading-[0.9] tracking-[-0.025em] text-[var(--color-accent-text)]">
                  Zaky
                  <span className="not-italic text-[var(--color-foreground)]">.</span>
                </span>
                <span
                  aria-hidden="true"
                  className="monograph-rule hidden h-px flex-1 bg-[var(--color-border)] sm:block"
                />
              </span>
            </h1>

            {/* Crisp Editorial Statement with smooth fade-blur rotating discipline */}
            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[var(--color-muted-foreground)]">
              <span className="font-medium text-[var(--color-foreground)]">
                {t("bioLead")}
              </span>{" "}
              <span className="editorial-serif inline-grid border-b border-[var(--color-accent)]/60 px-1.5 text-center text-[23px] leading-none italic text-[var(--color-accent-text)]">
                {rotatingWords.map((word, idx) => (
                  <span
                    key={word}
                    aria-hidden={idx !== wordIndex}
                    className={`col-start-1 row-start-1 transition-all duration-700 ease-out motion-reduce:transition-none ${
                      idx === wordIndex
                        ? "translate-y-0 opacity-100 blur-none"
                        : "pointer-events-none translate-y-1 opacity-0 blur-[3px]"
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </span>{" "}
              {t("bioRest")}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#work"
                className="btn-editorial-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-medium"
              >
                <span>{t("ctaWork")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-ghost inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm"
              >
                <ArrowDownToLine
                  className="h-3.5 w-3.5 text-[var(--color-accent-text)]"
                  aria-hidden="true"
                />
                <span>Résumé PDF</span>
              </a>
            </div>

            {/* Same-Themed Social Stamps (GitHub, LinkedIn, Instagram, Email) */}
            <div className="mt-6">
              <SocialLinks variant="stamps" />
            </div>
          </div>

          {/* Col 2: Pinned Monochrome Polaroid with Tape Strip (Flippable HR Card!) */}
          <div className="relative mx-auto w-full max-w-[248px] pt-3 lg:mx-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 z-20 h-6 w-20 -translate-x-1/2 -rotate-2 border border-[var(--color-accent)]/35 bg-[var(--color-accent-soft)] backdrop-blur-[1px]"
            />

            <div className="flip-scene">
              <div
                className="flip-card h-[335px] w-full cursor-pointer"
                data-flipped={flipped ? "true" : "false"}
                onClick={() => setFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label={flipped ? t("flipToPhoto") : t("flipToCard")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlipped((prev) => !prev);
                  }
                }}
              >
                {/* FRONT */}
                <figure className="flip-face gallery-print absolute inset-0 flex flex-col">
                  <div className="relative flex-1 overflow-hidden">
                    <Image
                      src={PROFILE.portraitPath}
                      alt={`Portrait of ${PROFILE.fullName}`}
                      fill
                      priority
                      sizes="248px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between py-2.5 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                    <span>{t("portraitCaption")}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--color-accent-text)]">
                      <RotateCw className="h-3 w-3" aria-hidden="true" />
                      {t("flipToCard")}
                    </span>
                  </figcaption>
                </figure>

                {/* BACK: Archival HR Index Card */}
                <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between border border-[var(--color-accent)] bg-[var(--color-surface-elevated)] p-4 shadow-xl">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-2 font-mono text-[9px] tracking-widest text-[var(--color-accent-text)]">
                      <span>{t("hrCardHeader")}</span>
                      <RotateCw className="h-3 w-3" aria-hidden="true" />
                    </div>
                    <dl className="mt-3 space-y-2 text-[11px]">
                      <div>
                        <dt className="font-mono text-[9px] uppercase text-[var(--color-muted-foreground)]">
                          {t("hrFields.name")}
                        </dt>
                        <dd className="editorial-serif text-lg leading-tight text-[var(--color-foreground)]">
                          {PROFILE.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] uppercase text-[var(--color-muted-foreground)]">
                          {t("hrFields.role")}
                        </dt>
                        <dd className="font-medium text-[var(--color-accent-text)]">
                          {t("hrFields.roleVal")}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] uppercase text-[var(--color-muted-foreground)]">
                          {t("hrFields.study")}
                        </dt>
                        <dd className="text-[var(--color-foreground)]">
                          {t("hrFields.studyVal")}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] uppercase text-[var(--color-muted-foreground)]">
                          {t("hrFields.lang")}
                        </dt>
                        <dd className="text-[var(--color-muted-foreground)]">
                          {t("hrFields.langVal")}
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <p className="border-t border-[var(--color-border)] pt-2 text-center font-mono text-[9px] text-[var(--color-muted-foreground)]">
                    {t("flipToPhoto")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Architectural Vertical Specimen Strip */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--color-border)] pt-5 lg:grid-cols-1 lg:gap-0 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div className="lg:border-b lg:border-[var(--color-border)] lg:pb-3.5">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-muted-foreground)]">
                {t("credsBox.gpaLabel")}
              </dt>
              <dd className="editorial-serif mt-0.5 text-3xl text-[var(--color-foreground)]">
                3.69
              </dd>
            </div>

            <div className="lg:border-b lg:border-[var(--color-border)] lg:py-3.5">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-muted-foreground)]">
                {t("credsBox.labLabel")}
              </dt>
              <dd className="editorial-serif mt-0.5 text-2xl text-[var(--color-foreground)]">
                {t("credsBox.labVal")}
              </dd>
              <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                C++ · DSA · Net
              </p>
            </div>

            <div className="lg:border-b lg:border-[var(--color-border)] lg:py-3.5">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-muted-foreground)]">
                HIMATIF · UPNVY
              </dt>
              <dd className="editorial-serif mt-0.5 text-2xl text-[var(--color-foreground)]">
                AMD Tech Gen
              </dd>
              <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                Head of Committee
              </p>
            </div>

            <div className="lg:pt-3.5">
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-muted-foreground)]">
                {t("credsBox.certsLabel")}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-2 font-mono text-[10px]">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 border-b border-[var(--color-accent)] pb-0.5 text-[var(--color-accent-text)] transition-opacity hover:opacity-75"
                  >
                    <span>{cert.shortLabel}</span>
                    <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* PLAYFUL TACTILE STUDIO DESK: Fanned Persona Deck + Draggable Skill Stickers */}
        <StudioDeskBand locale={locale} />
      </div>
    </section>
  );
}
