"use client";

import {
  ChevronLeft,
  ChevronRight,
  Expand,
  FileCode2,
  FolderGit2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import type { Locale } from "@/i18n/routing";

export function ProjectShowcaseStage({
  project,
  locale,
  expanded = false,
}: {
  project: ProjectItem;
  locale: Locale;
  expanded?: boolean;
}) {
  const [reelIndex, setReelIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const isId = locale === "id";

  // Reset reel whenever project changes
  useEffect(() => {
    setReelIndex(0);
    setLightboxIdx(null);
  }, [project.slug]);

  // Gentle auto-crossfade for multi-screenshot browser reels (pauses on hover & reduced motion)
  useEffect(() => {
    if (
      project.mediaLayout !== "browser-reel" ||
      project.screenshots.length <= 1 ||
      hovered ||
      lightboxIdx !== null
    ) {
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % project.screenshots.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [hovered, lightboxIdx, project.mediaLayout, project.screenshots.length]);

  // Lightbox Escape / Arrow navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight" && project.screenshots.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % project.screenshots.length
        );
      }
      if (e.key === "ArrowLeft" && project.screenshots.length > 1) {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + project.screenshots.length) %
              project.screenshots.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, project.screenshots.length]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5.5,
      ry: (px - 0.5) * 6.5,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  /* ========================================================================
     1. DUAL FLOATING PHONES — SehatYuk (Splash + Home real Flutter screens)
     ======================================================================== */
  if (project.mediaLayout === "dual-phone" && project.screenshots.length >= 2) {
    const [splash, home] = project.screenshots;

    return (
      <>
        <div
          key={project.slug}
          onPointerEnter={() => setHovered(true)}
          onPointerMove={handleStageMove}
          onPointerLeave={resetTilt}
          className={`plate-enter relative flex flex-col justify-between overflow-hidden border border-[var(--color-border)] bg-[var(--color-background)] p-5 sm:p-6 ${
            expanded ? "min-h-[430px]" : "min-h-[340px]"
          }`}
          style={{
            backgroundImage:
              "radial-gradient(color-mix(in srgb, var(--color-foreground) 12%, transparent) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
            perspective: "1100px",
          }}
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--color-muted-foreground)]">
            <span>{project.mediaBarLabel}</span>
            <span>
              {isId ? "Klik layar untuk perbesar" : "Click a screen to inspect"}
            </span>
          </div>

          {/* Floating Phone Duet with gentle 3D hover parallax */}
          <div
            className="my-4 flex flex-1 items-center justify-center gap-4 sm:gap-7 transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.rx * 0.7}deg) rotateY(${tilt.ry * 0.7}deg)`,
            }}
          >
            {/* Left Phone: Loading / Splash Screen (gentle breathing float) */}
            <div className="phone-float-a">
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                aria-label={`Zoom ${splash.caption[locale]}`}
                className="group relative w-[132px] -rotate-3 cursor-zoom-in transition-all duration-500 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.04] sm:w-[156px]"
              >
                <div className="overflow-hidden rounded-[24px] border-[5px] border-[#1A1A18] bg-[#0D7A6F] shadow-[0_24px_46px_-16px_rgba(0,0,0,0.48)]">
                  <div className="relative aspect-[9/19.2] w-full">
                    <Image
                      src={splash.src}
                      alt={splash.alt}
                      fill
                      sizes="(max-width: 640px) 132px, 160px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <span className="mt-2.5 block text-center font-mono text-[9px] text-[var(--color-muted-foreground)] group-hover:text-[var(--color-accent-text)]">
                  {splash.caption[locale]}
                </span>
              </button>
            </div>

            {/* Right Phone: Home Page (counter-phase breathing float) */}
            <div className="phone-float-b">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                aria-label={`Zoom ${home.caption[locale]}`}
                className="group relative z-10 w-[144px] translate-y-2 rotate-2 cursor-zoom-in transition-all duration-500 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.04] sm:w-[172px]"
              >
                <div className="overflow-hidden rounded-[26px] border-[5px] border-[#1A1A18] bg-white shadow-[0_28px_52px_-16px_rgba(0,0,0,0.52)]">
                  <div className="relative aspect-[9/19.2] w-full">
                    <Image
                      src={home.src}
                      alt={home.alt}
                      fill
                      sizes="(max-width: 640px) 144px, 176px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <span className="mt-2.5 block text-center font-mono text-[9px] text-[var(--color-foreground)] group-hover:text-[var(--color-accent-text)]">
                  {home.caption[locale]}
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 font-mono text-[10px] text-[var(--color-muted-foreground)]">
            <span>Flutter · Dart · Android Build</span>
            <button
              type="button"
              onClick={() => setLightboxIdx(1)}
              className="inline-flex cursor-pointer items-center gap-1 text-[var(--color-accent-text)] hover:underline"
            >
              <Expand className="h-3 w-3" aria-hidden="true" />
              <span>{isId ? "Perbesar" : "Inspect"}</span>
            </button>
          </div>
        </div>

        {lightboxIdx !== null && (
          <LightboxModal
            screenshots={project.screenshots}
            index={lightboxIdx}
            locale={locale}
            onClose={() => setLightboxIdx(null)}
            onChange={setLightboxIdx}
          />
        )}
      </>
    );
  }

  /* ========================================================================
     2. BROWSER FRAME & MULTI-SHOT REEL — SIAGA & SPK Fuzzy Irigasi
     ======================================================================== */
  if (
    (project.mediaLayout === "browser" ||
      project.mediaLayout === "browser-reel") &&
    project.screenshots.length > 0
  ) {
    const activeShot = project.screenshots[reelIndex] ?? project.screenshots[0];
    const hasMultiple = project.screenshots.length > 1;

    return (
      <>
        <div
          key={project.slug}
          onPointerEnter={() => setHovered(true)}
          onPointerMove={handleStageMove}
          onPointerLeave={resetTilt}
          className="plate-enter relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-background)] p-4 sm:p-6"
          style={{
            perspective: "1200px",
            backgroundImage:
              "radial-gradient(color-mix(in srgb, var(--color-foreground) 12%, transparent) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* Floating tilted browser mockup with deeper studio elevation */}
          <div
            className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] shadow-[0_28px_56px_-20px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Minimal browser top chrome */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
                <span className="ml-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                  {project.mediaBarLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(reelIndex)}
                aria-label={isId ? "Perbesar gambar" : "Open full screenshot"}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[var(--color-accent-text)] hover:underline"
              >
                <Expand className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {isId ? "Perbesar" : "Zoom"}
                </span>
              </button>
            </div>

            {/* Real Screenshot Viewport with Exact Native Aspect Ratio & Smooth Crossfade */}
            <button
              type="button"
              onClick={() => setLightboxIdx(reelIndex)}
              aria-label={`Inspect ${activeShot.alt}`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden bg-white ${
                project.mediaLayout === "browser"
                  ? "aspect-[2/1]"
                  : "aspect-[16/9]"
              }`}
            >
              {project.screenshots.map((shot, idx) => (
                <Image
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  priority={project.slug === "siaga" && idx === 0}
                  sizes={
                    expanded
                      ? "(max-width: 1024px) 100vw, 960px"
                      : "(max-width: 1024px) 100vw, 720px"
                  }
                  className={`object-contain object-top transition-all duration-700 ease-out group-hover:scale-[1.015] ${
                    idx === reelIndex
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                />
              ))}

              {/* Subtle dynamic glass glare following mouse */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.14), transparent 60%)`,
                }}
              />
            </button>
          </div>

          {/* Caption & Multi-Shot Filmstrip Controls */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
              {activeShot.caption[locale]}
            </p>

            {hasMultiple && (
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Project screenshots"
              >
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === reelIndex}
                    onClick={() => setReelIndex(idx)}
                    className={`relative cursor-pointer overflow-hidden border px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                      idx === reelIndex
                        ? "border-[var(--color-accent-text)] bg-[var(--color-accent-text)] text-[var(--color-on-accent)]"
                        : "border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
                    }`}
                  >
                    <span>0{idx + 1}</span>
                    {idx === reelIndex && !hovered && lightboxIdx === null && (
                      <span
                        key={`${project.slug}-${reelIndex}`}
                        aria-hidden="true"
                        className="reel-progress absolute bottom-0 left-0 h-[2px] w-full bg-[var(--color-on-accent)]/70"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {lightboxIdx !== null && (
          <LightboxModal
            screenshots={project.screenshots}
            index={lightboxIdx}
            locale={locale}
            onClose={() => setLightboxIdx(null)}
            onChange={setLightboxIdx}
          />
        )}
      </>
    );
  }

  /* ========================================================================
     3. JUPYTER / PYTHON RESEARCH FOLIO — Customer Segmentation (No App UI)
     ======================================================================== */
  return (
    <div
      key={project.slug}
      className="plate-enter flex min-h-[300px] flex-col justify-between border border-[var(--color-border)] bg-[var(--color-background)] p-5 sm:p-6"
      style={{
        backgroundImage:
          "radial-gradient(color-mix(in srgb, var(--color-foreground) 10%, transparent) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3 font-mono text-[10px] text-[var(--color-muted-foreground)]">
        <span className="inline-flex items-center gap-1.5 text-[var(--color-accent-text)]">
          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
          {project.mediaBarLabel}
        </span>
        <span>
          {isId
            ? "Proyek Jupyter Notebook (tanpa UI aplikasi)"
            : "Jupyter Notebook project (code & analysis)"}
        </span>
      </div>

      {/* Authentic Reproducible Repository Structure */}
      <div className="my-5 grid gap-5 sm:grid-cols-2">
        <div className="border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 font-mono text-[11px] leading-relaxed">
          <p className="mb-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--color-accent-text)]">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            Reproducible Layout
          </p>
          <pre className="overflow-x-auto text-[var(--color-foreground)]">
{`customer-segmentation/
├── configs/   # YAML hyperparameters
├── data/      # UCI Online Retail
├── notebooks/ # RFM + K-Means EDA
└── src/       # Modular pipeline`}
          </pre>
        </div>

        <div className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent-text)]">
              {isId ? "Alur Eksperimen" : "Pipeline Summary"}
            </p>
            <ol className="mt-2.5 space-y-1.5 text-xs text-[var(--color-foreground)]">
              <li>
                <span className="mr-2 font-mono text-[10px] text-[var(--color-accent-text)]">
                  01
                </span>
                {isId
                  ? "Pembersihan transaksi & agregasi metrik RFM"
                  : "Transaction cleaning & RFM feature engineering"}
              </li>
              <li>
                <span className="mr-2 font-mono text-[10px] text-[var(--color-accent-text)]">
                  02
                </span>
                {isId
                  ? "Klasterisasi K-Means dengan seed tetap & YAML"
                  : "K-Means clustering with fixed seed & YAML config"}
              </li>
              <li>
                <span className="mr-2 font-mono text-[10px] text-[var(--color-accent-text)]">
                  03
                </span>
                {isId
                  ? "Rekomendasi strategi promosi tiap segmen"
                  : "Actionable promotion strategy per buyer segment"}
              </li>
            </ol>
          </div>
          <p className="mt-3 border-t border-[var(--color-border)] pt-2 font-mono text-[10px] text-[var(--color-muted-foreground)]">
            Dataset: UCI Online Retail · Python · Jupyter
          </p>
        </div>
      </div>

      <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
        {isId
          ? "Disajikan langsung sebagai proyek riset & notebook yang dapat direproduksi."
          : "Presented honestly as a reproducible Python notebook & data pipeline."}
      </p>
    </div>
  );
}

/* ============================================================================
   Fullscreen Screenshot Lightbox Modal
   ============================================================================ */
function LightboxModal({
  screenshots,
  index,
  locale,
  onClose,
  onChange,
}: {
  screenshots: ProjectItem["screenshots"];
  index: number;
  locale: Locale;
  onClose: () => void;
  onChange: (next: number) => void;
}) {
  const shot = screenshots[index] ?? screenshots[0];
  const hasMultiple = screenshots.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption[locale]}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
      >
        <div className="mb-3 flex w-full items-center justify-between text-[#ECE7DE]">
          <span className="font-mono text-xs">{shot.caption[locale]}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:border-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex max-h-[78vh] w-full items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shot.src}
            alt={shot.alt}
            className="max-h-[78vh] w-auto max-w-full rounded-lg border border-white/15 object-contain shadow-2xl"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChange(
                    (index - 1 + screenshots.length) % screenshots.length
                  )
                }
                aria-label="Previous screenshot"
                className="absolute left-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:bg-black"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onChange((index + 1) % screenshots.length)}
                aria-label="Next screenshot"
                className="absolute right-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:bg-black"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
