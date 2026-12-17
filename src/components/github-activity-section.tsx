import { ArrowUpRight, GitBranch } from "lucide-react";
import { ExperienceJourney } from "@/components/experience-section";
import { Reveal } from "@/components/reveal";
import { PROFILE } from "@/data/portfolio";
import type { Locale } from "@/i18n/routing";

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "siaga",
    html_url: "https://github.com/farielzky/siaga",
    description:
      "DIY emergency facility finder & hold-to-SOS web app built with Leaflet.js & OSRM.",
    language: "JavaScript",
    pushed_at: "2026-11-16T05:57:50Z",
    fork: false,
  },
  {
    id: 2,
    name: "sehatyuk-app",
    html_url: "https://github.com/farielzky/sehatyuk-app",
    description:
      "Flutter health article app built in a 3-developer Figma-to-code workflow.",
    language: "Dart",
    pushed_at: "2026-11-02T08:18:33Z",
    fork: false,
  },
  {
    id: 3,
    name: "itc-the-seeker-2026-ariel",
    html_url: "https://github.com/farielzky/itc-the-seeker-2026-ariel",
    description:
      "Mobile Development Division Flutter build with IT Club UPNVY.",
    language: "Dart",
    pushed_at: "2026-05-05T16:34:35Z",
    fork: false,
  },
  {
    id: 4,
    name: "Project_Bioskop",
    html_url: "https://github.com/farielzky/Project_Bioskop",
    description: "Advanced Algorithmic Programming C++ cinema system project.",
    language: "C++",
    pushed_at: "2026-05-15T12:07:06Z",
    fork: false,
  },
];

const CURATED_DESCRIPTIONS: Record<string, Record<Locale, string>> = {
  siaga: {
    en: "DIY emergency facility finder & hold-to-SOS built with Leaflet.js & OSRM.",
    id: "Pencari fasilitas darurat DIY & tahan-SOS berbasis Leaflet.js & OSRM.",
  },
  "sehatyuk-app": {
    en: "Flutter health article app with Splash/Home UI, NewsAPI & 3-dev Git flow.",
    id: "Aplikasi artikel kesehatan Flutter dengan UI Splash/Home & kolaborasi Git.",
  },
  "ibm-bob-testcraft": {
    en: "JavaScript web tooling & testing exploration repository.",
    id: "Eksplorasi pengembangan web dan pengujian dengan JavaScript.",
  },
  "itc-the-seeker-2026-ariel": {
    en: "Flutter mobile build for IT Club UPNVY Mobile Development Division.",
    id: "Aplikasi mobile Flutter untuk Divisi Mobile Development IT Club UPNVY.",
  },
  Project_Bioskop: {
    en: "C++ Advanced Algorithmic Programming coursework project.",
    id: "Proyek C++ mata kuliah Pemrograman Algoritma Lanjut.",
  },
};

const EXCLUDE_PATTERNS = /latihan|kuis|responsi|rental/i;

async function fetchGitHubSnapshot(): Promise<{
  repos: GitHubRepo[];
  totalPublic: number;
  languages: { name: string; count: number; pct: number }[];
  live: boolean;
}> {
  const computeLanguages = (list: GitHubRepo[]) => {
    const counts = new Map<string, number>();
    for (const r of list) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const entries = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    const total = entries.reduce((sum, [, c]) => sum + c, 0) || 1;
    return entries.map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / total) * 100),
    }));
  };

  try {
    const res = await fetch(
      "https://api.github.com/users/farielzky/repos?sort=pushed&per_page=25",
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }
    );

    if (!res.ok) {
      return {
        repos: FALLBACK_REPOS,
        totalPublic: 16,
        languages: computeLanguages(FALLBACK_REPOS),
        live: false,
      };
    }

    const all = (await res.json()) as GitHubRepo[];
    if (!Array.isArray(all) || all.length === 0) {
      return {
        repos: FALLBACK_REPOS,
        totalPublic: 16,
        languages: computeLanguages(FALLBACK_REPOS),
        live: false,
      };
    }

    const clean = all
      .filter((r) => !r.fork && !EXCLUDE_PATTERNS.test(r.name))
      .slice(0, 4);

    return {
      repos: clean.length > 0 ? clean : FALLBACK_REPOS,
      totalPublic: all.length,
      languages: computeLanguages(all),
      live: true,
    };
  } catch {
    return {
      repos: FALLBACK_REPOS,
      totalPublic: 16,
      languages: computeLanguages(FALLBACK_REPOS),
      live: false,
    };
  }
}

function formatMonthYear(iso: string, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "2026";
  }
}

const LANG_SHADES = ["#7CB369", "#ECE7DE", "#8F8A82", "#4A803D"];

export async function GithubActivitySection({ locale }: { locale: Locale }) {
  const { repos, totalPublic, languages, live } = await fetchGitHubSnapshot();
  const isId = locale === "id";

  return (
    <section
      id="journey"
      className="scroll-mt-8 border-t border-[var(--color-border)] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* 1. Effortless Top-to-Bottom Sticky Editorial Scroll Timeline */}
        <ExperienceJourney locale={locale} />

        {/* 2. Clean Full-Width Live GitHub Dispatch Bar Below (Zero competing focus!) */}
        <Reveal delayMs={80}>
          <aside
            id="github"
            className="mt-16 scroll-mt-10 border border-[#262420] bg-[#141311] p-6 text-[#ECE7DE] shadow-[0_22px_48px_-24px_rgba(0,0,0,0.42)] sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262420] pb-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7CB369] opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7CB369]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7CB369]">
                  {live ? "LIVE GITHUB ACTIVITY" : "GITHUB · @farielzky"}
                </span>
                <span className="hidden font-mono text-[10px] text-[#8F8A82] sm:inline">
                  · {isId ? "Repositori terbaru di publik" : "Latest public repositories"}
                </span>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2E2C27] bg-[#1C1B18] px-3.5 py-1 font-mono text-[10px] text-[#ECE7DE] transition-colors hover:border-[#7CB369] hover:text-[#7CB369]"
              >
                <GitBranch
                  className="h-3 w-3 text-[#7CB369]"
                  aria-hidden="true"
                />
                <span>{totalPublic}+ public repos</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {/* Proportional Language Mix Bar */}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#262420] sm:max-w-xs">
                {languages.map((lang, idx) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${lang.pct}%`,
                      backgroundColor: LANG_SHADES[idx % LANG_SHADES.length],
                    }}
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-[#9E9990]">
                {languages.map((lang, idx) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: LANG_SHADES[idx % LANG_SHADES.length],
                      }}
                      aria-hidden="true"
                    />
                    <span>
                      {lang.name} {lang.pct}%
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* 4 Clean Horizontal Repo Cards */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {repos.map((repo) => {
                const desc =
                  repo.description ||
                  CURATED_DESCRIPTIONS[repo.name]?.[locale] ||
                  (isId
                    ? "Repositori publik di @farielzky."
                    : "Public repository on @farielzky.");

                return (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between border border-[#262420] bg-[#1B1A17] p-3.5 transition-colors hover:border-[#7CB369]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="truncate font-semibold text-[#ECE7DE] group-hover:text-[#7CB369]">
                          /{repo.name}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[#7CB369]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#A39E95]">
                        {desc}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#262420] pt-2 font-mono text-[10px] text-[#8F8A82]">
                      <span className="text-[#7CB369]">
                        {repo.language || "Code"}
                      </span>
                      <span>{formatMonthYear(repo.pushed_at, locale)}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
