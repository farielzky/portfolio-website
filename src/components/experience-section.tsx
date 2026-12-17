import {
  ArrowUpRight,
  Award,
  GraduationCap,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CERTIFICATIONS, EXPERIENCES } from "@/data/portfolio";
import type { Locale } from "@/i18n/routing";

const ROLE_TAGS: Record<string, string[]> = {
  "lab-assistant": ["C++", "Graph Algorithms", "Data Structures", "Networks"],
  himatif: ["AMD Indonesia", "Head of Committee", "GEMASTIK 2026"],
  "itc-upnvy": ["Flutter", "UI Design", "Git/GitHub"],
  "pkkbn-mentor": ["Mentoring", "Leadership"],
  "campus-events": ["PR / Liaison", "Event Ops", "Logistics"],
};

export function ExperienceJourney({ locale }: { locale: Locale }) {
  const isId = locale === "id";

  const education = EXPERIENCES.find((e) => e.id === "upnvy-bsc");
  const featuredRoles = EXPERIENCES.filter(
    (e) =>
      e.id === "lab-assistant" ||
      e.id === "himatif" ||
      e.id === "itc-upnvy"
  );
  const supportingRoles = EXPERIENCES.filter(
    (e) => e.id === "pkkbn-mentor" || e.id === "campus-events"
  );

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
      {/* LEFT STICKY ANCHOR: Clean single-line heading + Education + Verified Certs */}
      <div className="lg:sticky lg:top-12 lg:col-span-4">
        <h2 className="editorial-serif flex items-baseline gap-3 text-3xl text-[var(--color-foreground)] sm:text-4xl">
          <span className="font-mono text-xs text-[var(--color-accent-text)]">
            02
          </span>
          <span>{isId ? "Pengalaman" : "Experience"}</span>
        </h2>

        {/* Education Anchor Card */}
        {education && (
          <div className="mt-6 border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[var(--color-muted-foreground)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--color-accent-text)]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                {isId ? "PENDIDIKAN" : "EDUCATION"}
              </span>
              <span>{education.period}</span>
            </div>
            <p className="editorial-serif mt-2.5 text-2xl leading-snug text-[var(--color-foreground)]">
              {education.org}
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-muted-foreground)]">
              {education.content[locale].role}
            </p>
            <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-[var(--color-border)] pt-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                {isId ? "IPK Saat Ini" : "Current GPA"}
              </span>
              <span className="editorial-serif text-3xl text-[var(--color-foreground)]">
                3.69
                <span className="ml-1 font-mono text-xs text-[var(--color-muted-foreground)]">
                  / 4.00
                </span>
              </span>
            </div>
          </div>
        )}

        {/* Verified Certifications (IBM SkillsBuild + Dicoding) */}
        <div className="mt-6">
          <p className="mb-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-muted-foreground)]">
            <Award
              className="h-3.5 w-3.5 text-[var(--color-accent-text)]"
              aria-hidden="true"
            />
            {isId ? "Sertifikasi Terverifikasi" : "Verified Certifications"}
          </p>
          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.id}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[var(--color-foreground)] transition-colors group-hover:text-[var(--color-accent-text)]">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: SINGLE CLEAN TOP-TO-BOTTOM VISUAL TIMELINE SPINE (Zero clicks needed!) */}
      <div className="relative lg:col-span-8">
        {/* Continuous vertical timeline thread */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-[11px] top-3 w-px bg-[var(--color-border)]"
        />

        <div className="space-y-6">
          {featuredRoles.map((item, idx) => {
            const copy = item.content[locale];
            const isPrimary = idx === 0;
            const tags = ROLE_TAGS[item.id] ?? [];

            return (
              <Reveal key={item.id} delayMs={idx * 60}>
                <article className="relative pl-9 sm:pl-10">
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border bg-[var(--color-background)] ${
                      isPrimary
                        ? "border-[var(--color-accent-text)]"
                        : "border-[var(--color-border)]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isPrimary
                          ? "bg-[var(--color-accent-text)]"
                          : "bg-[var(--color-muted-foreground)]/60"
                      }`}
                    />
                  </span>

                  {/* Clean, generous, breathable editorial card */}
                  <div
                    className={`border p-6 transition-colors duration-300 hover:border-[var(--color-accent-text)] sm:p-7 ${
                      isPrimary
                        ? "border-[var(--color-accent)]/60 bg-[var(--color-surface-elevated)] shadow-[0_14px_34px_-24px_rgba(0,0,0,0.28)]"
                        : "border-[var(--color-border)] bg-[var(--color-surface)]/45"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="inline-flex items-center gap-2 uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
                        {isPrimary && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                        )}
                        {item.period}
                      </span>
                      <span className="text-[var(--color-muted-foreground)]">
                        {item.org}
                      </span>
                    </div>

                    <h3 className="editorial-serif mt-2.5 text-3xl leading-tight text-[var(--color-foreground)] sm:text-[34px]">
                      {copy.role}
                    </h3>

                    {copy.highlight && (
                      <p className="mt-1 font-mono text-xs text-[var(--color-accent-text)]">
                        {copy.highlight}
                      </p>
                    )}

                    <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[var(--color-muted-foreground)]">
                      {copy.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-text)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-muted-foreground)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Compact Combined Card for Mentoring & Earlier Campus Committees */}
          <Reveal delayMs={180}>
            <div className="relative pl-9 sm:pl-10">
              <span
                aria-hidden="true"
                className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-background)]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--color-muted-foreground)]/45" />
              </span>

              <div className="border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/30 p-6">
                <p className="editorial-caption mb-4">
                  {isId
                    ? "MENTORING & KEPANITIAAN KAMPUS (2024 — 2026)"
                    : "MENTORING & CAMPUS COMMITTEES (2024 — 2026)"}
                </p>

                <div className="grid gap-5 sm:grid-cols-2">
                  {supportingRoles.map((item) => {
                    const copy = item.content[locale];
                    return (
                      <div key={item.id}>
                        <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                          {item.period}
                        </p>
                        <h4 className="editorial-serif mt-1 text-2xl text-[var(--color-foreground)]">
                          {copy.role}
                        </h4>
                        <p className="mt-0.5 text-xs text-[var(--color-accent-text)]">
                          {item.org}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted-foreground)]">
                          {copy.bullets[0]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
