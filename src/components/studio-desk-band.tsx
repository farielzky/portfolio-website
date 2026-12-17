"use client";

import { ArrowUpRight, GripHorizontal, RotateCcw, Shuffle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

interface HatItem {
  id: string;
  label: string;
  headline: string;
  detail: string;
  proof: string;
}

interface StickerSpec {
  id: string;
  name: string;
  tag: string;
  tilt: number;
  variant: "sage" | "ink" | "ticket" | "paper";
  proof: Record<Locale, string>;
  href?: string;
}

const SKILL_STICKERS: StickerSpec[] = [
  {
    id: "flutter",
    name: "Flutter",
    tag: "UI · MOBILE",
    tilt: -3,
    variant: "sage",
    proof: {
      en: "Architected SehatYuk & built Login/Home UI + IT Club Mobile Division.",
      id: "Membangun fondasi & UI Login/Home SehatYuk + Divisi Mobile ITC.",
    },
    href: "/work/sehatyuk",
  },
  {
    id: "dart",
    name: "Dart",
    tag: "CERTIFIED",
    tilt: 2.5,
    variant: "ticket",
    proof: {
      en: "Dicoding certified · REST JSON parsing, SharedPreferences & Flutter state.",
      id: "Tersertifikasi Dicoding · parsing JSON REST, SharedPreferences & state Flutter.",
    },
    href: "/work/sehatyuk",
  },
  {
    id: "leaflet",
    name: "Leaflet.js",
    tag: "MAPS",
    tilt: -1.8,
    variant: "ink",
    proof: {
      en: "Powers SIAGA's interactive Yogyakarta (DIY) emergency facility map.",
      id: "Menggerakkan peta fasilitas darurat Yogyakarta (DIY) di proyek SIAGA.",
    },
    href: "/work/siaga",
  },
  {
    id: "figma",
    name: "Figma",
    tag: "DESIGN",
    tilt: 3.2,
    variant: "paper",
    proof: {
      en: "Designed wireframes & UI frames before coding SehatYuk in Flutter.",
      id: "Merancang wireframe & layar UI sebelum implementasi SehatYuk di Flutter.",
    },
    href: "/work/sehatyuk",
  },
  {
    id: "nextjs",
    name: "Next.js",
    tag: "WEB",
    tilt: -2.4,
    variant: "ticket",
    proof: {
      en: "Built this bilingual portfolio with App Router, Server Actions & Tailwind v4.",
      id: "Membangun portofolio dwibahasa ini dengan App Router, Server Actions & Tailwind v4.",
    },
  },
  {
    id: "cpp",
    name: "C++",
    tag: "LAB ASST",
    tilt: 2.2,
    variant: "ink",
    proof: {
      en: "Taught Advanced Graph Algorithms & Data Structures as Informatics Lab Assistant.",
      id: "Mengajar Algoritma Graf & Struktur Data sebagai Asisten Lab Informatika.",
    },
    href: "/#journey",
  },
  {
    id: "javascript",
    name: "JavaScript",
    tag: "WEB",
    tilt: -2.6,
    variant: "paper",
    proof: {
      en: "Built SIAGA's distance matching, WhatsApp SOS handoff & audio alarm.",
      id: "Membangun pencarian jarak terdekat, alur SOS WhatsApp & alarm di SIAGA.",
    },
    href: "/work/siaga",
  },
  {
    id: "firebase",
    name: "Firebase",
    tag: "AUTH",
    tilt: 1.8,
    variant: "paper",
    proof: {
      en: "Connected SehatYuk Login UI with the team's Firebase Auth & Firestore layer.",
      id: "Menghubungkan UI Login SehatYuk dengan Firebase Auth & Firestore tim.",
    },
    href: "/work/sehatyuk",
  },
  {
    id: "python",
    name: "Python",
    tag: "AI / ML",
    tilt: -1.6,
    variant: "sage",
    proof: {
      en: "Built SPK Fuzzy Irigasi (Mamdani) & Customer Segmentation (RFM + K-Means).",
      id: "Membangun SPK Fuzzy Irigasi (Mamdani) & Segmentasi Pelanggan (RFM + K-Means).",
    },
    href: "/work/spk-fuzzy-irigasi",
  },
  {
    id: "git",
    name: "Git & GitHub",
    tag: "3-DEV FLOW",
    tilt: 2.8,
    variant: "ticket",
    proof: {
      en: "Split SehatYuk into 3 parallel Git tracks so 3 devs shipped cleanly together.",
      id: "Membagi SehatYuk ke 3 jalur Git paralel agar 3 developer bekerja serentak.",
    },
    href: "/work/sehatyuk",
  },
];

/* Delicate custom editorial stamp drawings per persona card */
function CardEmblem({ id }: { id: string }) {
  if (id === "builder") {
    return (
      <svg
        viewBox="0 0 64 42"
        className="h-9 w-14 opacity-85"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="4"
          width="24"
          height="34"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <line x1="9" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.4" />
        <rect
          x="9"
          y="17"
          width="12"
          height="10"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 2"
        />
        <path
          d="M32 21 H42 M39 17 L43 21 L39 25"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="47"
          y="9"
          width="14"
          height="24"
          rx="2.5"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }
  if (id === "teacher") {
    return (
      <svg
        viewBox="0 0 64 42"
        className="h-9 w-14 opacity-85"
        fill="none"
        aria-hidden="true"
      >
        <line x1="14" y1="22" x2="32" y2="10" stroke="currentColor" strokeWidth="1.3" />
        <line x1="14" y1="22" x2="32" y2="33" stroke="currentColor" strokeWidth="1.3" />
        <line x1="32" y1="10" x2="52" y2="20" stroke="currentColor" strokeWidth="1.3" />
        <line x1="32" y1="33" x2="52" y2="20" stroke="currentColor" strokeWidth="1.3" />
        <line x1="32" y1="10" x2="32" y2="33" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 2" />
        <circle cx="14" cy="22" r="4.5" fill="currentColor" />
        <circle cx="32" cy="10" r="4.5" stroke="currentColor" strokeWidth="1.4" fill="var(--color-foreground)" />
        <circle cx="32" cy="33" r="4.5" stroke="currentColor" strokeWidth="1.4" fill="var(--color-foreground)" />
        <circle cx="52" cy="20" r="4.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 64 42"
      className="h-9 w-14 opacity-85"
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 34 V8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 28 C24 28 24 14 36 14 H52"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M12 20 C24 20 26 30 38 30 H52"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 2"
      />
      <circle cx="12" cy="8" r="3.5" fill="currentColor" />
      <circle cx="52" cy="14" r="3.5" fill="currentColor" />
      <circle cx="52" cy="30" r="3.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function StudioDeskBand({ locale }: { locale: Locale }) {
  const t = useTranslations("hero");
  const hats = t.raw("hats.items") as HatItem[];
  const isId = locale === "id";

  // Fanned card deck order: index 0 is on top!
  const [deckOrder, setDeckOrder] = useState<number[]>([0, 1, 2]);
  const [activeSticker, setActiveSticker] = useState<StickerSpec>(
    SKILL_STICKERS[0]
  );

  // Draggable sticker offsets (pure CSS transform, 60fps, zero re-layout)
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>(
    {}
  );
  const [zOrder, setZOrder] = useState<Record<string, number>>({});
  const topZRef = useRef(10);
  const dragStateRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  } | null>(null);

  const hasDraggedAny = Object.keys(offsets).length > 0;

  const dealNextCard = () => {
    setDeckOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  const bringCardToFront = (hatIndex: number) => {
    setDeckOrder((prev) => [
      hatIndex,
      ...prev.filter((idx) => idx !== hatIndex),
    ]);
  };

  const handlePointerDown = (
    sticker: StickerSpec,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    setActiveSticker(sticker);
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZOrder((prev) => ({ ...prev, [sticker.id]: nextZ }));

    // Enable free drag on mouse/pen (keep touch tap-friendly for vertical scrolling)
    if (e.pointerType !== "mouse") return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const current = offsets[sticker.id] ?? { x: 0, y: 0 };
    dragStateRef.current = {
      id: sticker.id,
      startX: e.clientX,
      startY: e.clientY,
      baseX: current.x,
      baseY: current.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true;

    // Gentle clamp so stickers stay playably near the drafting mat
    const nx = Math.max(-140, Math.min(140, drag.baseX + dx));
    const ny = Math.max(-65, Math.min(65, drag.baseY + dy));
    setOffsets((prev) => ({ ...prev, [drag.id]: { x: nx, y: ny } }));
  };

  const handlePointerUp = () => {
    dragStateRef.current = null;
  };

  const stickerClasses = (sticker: StickerSpec, isSelected: boolean) => {
    const ring = isSelected
      ? "ring-2 ring-[var(--color-accent-text)] ring-offset-2 ring-offset-[var(--color-surface)]"
      : "";

    switch (sticker.variant) {
      case "sage":
        return `rounded-full border border-[var(--color-accent-text)] bg-[var(--color-accent-text)] text-[var(--color-on-accent)] shadow-sm ${ring}`;
      case "ink":
        return `rounded-sm border border-[var(--color-foreground)] bg-[var(--color-foreground)] text-[var(--color-background)] shadow-sm ${ring}`;
      case "ticket":
        return `rounded-none border border-dashed border-[var(--color-accent)] bg-[var(--color-surface-elevated)] text-[var(--color-foreground)] shadow-sm ${ring}`;
      default:
        return `rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] shadow-sm ${ring}`;
    }
  };

  return (
    <div
      className="relative overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-surface)]/55 py-10"
      style={{
        backgroundImage:
          "radial-gradient(color-mix(in srgb, var(--color-foreground) 13%, transparent) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="grid items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* ================================================================
            LEFT: FANNED PHYSICAL PERSONA CARD DECK (Click / Shuffle!)
            ================================================================ */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="editorial-caption text-[var(--color-accent-text)]">
              {isId ? "TUMPUKAN PERAN · KLIK KARTU" : "PERSONA DECK · TAP TO DEAL"}
            </span>
            <button
              type="button"
              onClick={dealNextCard}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-1 font-mono text-[10px] text-[var(--color-foreground)] shadow-xs transition-colors hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)]"
            >
              <Shuffle className="h-3 w-3" aria-hidden="true" />
              <span>{isId ? "Acak kartu" : "Deal next"}</span>
            </button>
          </div>

          {/* Fanned 3-Card Physical Stack */}
          <div className="relative mx-auto h-[235px] w-full max-w-[390px] sm:h-[225px]">
            {deckOrder
              .slice()
              .reverse()
              .map((hatIndex, reversePos) => {
                const depth = deckOrder.length - 1 - reversePos; // 0 = front, 1 = mid, 2 = back
                const hat = hats[hatIndex];
                if (!hat) return null;
                const isFront = depth === 0;

                // Tactile fanned stack geometry
                const transforms = [
                  "translate3d(0px, 0px, 0) rotate(-1deg) scale(1)",
                  "translate3d(10px, 11px, 0) rotate(2.4deg) scale(0.97)",
                  "translate3d(-8px, 19px, 0) rotate(-3.5deg) scale(0.94)",
                ];

                // Intentional contrast between the 3 physical cards (breaks visual monotony!)
                const cardPalette =
                  hatIndex === 1
                    ? "border-[var(--color-foreground)] bg-[var(--color-foreground)] text-[var(--color-background)]"
                    : hatIndex === 2
                      ? "border-[var(--color-accent-text)] bg-[var(--color-accent-text)] text-[var(--color-on-accent)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-foreground)]";

                const subTextTone =
                  hatIndex === 0
                    ? "text-[var(--color-muted-foreground)]"
                    : "opacity-80";

                return (
                  <button
                    key={hat.id}
                    type="button"
                    onClick={
                      isFront
                        ? dealNextCard
                        : () => bringCardToFront(hatIndex)
                    }
                    style={{
                      transform: transforms[depth],
                      zIndex: 30 - depth * 5,
                    }}
                    aria-label={`${hat.label}: ${hat.headline}. ${
                      isFront ? "Click to deal next card." : "Click to bring to front."
                    }`}
                    className={`absolute inset-x-0 top-0 flex h-[205px] w-full cursor-pointer flex-col justify-between rounded-xl border p-5 text-left shadow-[0_18px_36px_-20px_rgba(0,0,0,0.42)] transition-all duration-500 ease-out hover:-translate-y-0.5 motion-reduce:transition-none ${cardPalette}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-75">
                          CARD 0{hatIndex + 1} / 03 · {hat.label}
                        </span>
                        <h2 className="editorial-serif mt-1.5 text-3xl leading-[1.02]">
                          {hat.headline}
                        </h2>
                      </div>
                      <CardEmblem id={hat.id} />
                    </div>

                    <div>
                      <p className={`text-xs leading-relaxed sm:text-[13px] ${subTextTone}`}>
                        {hat.detail}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-current/15 pt-2.5 font-mono text-[10px]">
                        <span>{hat.proof}</span>
                        <span className="opacity-70">
                          {isFront
                            ? isId
                              ? "Klik → kartu berikut"
                              : "Tap → next card"
                            : ""}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
          </div>

          {/* Direct card selector dots */}
          <div className="mt-4 flex items-center justify-center gap-4 font-mono text-[10px]">
            {hats.map((hat, idx) => {
              const active = deckOrder[0] === idx;
              return (
                <button
                  key={hat.id}
                  type="button"
                  onClick={() => bringCardToFront(idx)}
                  className={`cursor-pointer border-b pb-0.5 transition-colors ${
                    active
                      ? "border-[var(--color-accent-text)] font-semibold text-[var(--color-accent-text)]"
                      : "border-transparent text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
                  }`}
                >
                  0{idx + 1} {hat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            RIGHT: DRAGGABLE TACTILE SKILL STICKER BOARD
            ================================================================ */}
        <div className="flex flex-col justify-between border-t border-[var(--color-border)] pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="editorial-caption inline-flex items-center gap-1.5 text-[var(--color-accent-text)]">
              <GripHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              {isId
                ? "MEJA STIKER STACK · GESER ATAU KLIK"
                : "STACK STICKER DESK · DRAG OR CLICK"}
            </span>

            {hasDraggedAny ? (
              <button
                type="button"
                onClick={() => setOffsets({})}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[var(--color-accent-text)] hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{isId ? "Rapikan meja" : "Tidy desk"}</span>
              </button>
            ) : (
              <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                {isId
                  ? "Stiker bisa digeser di desktop"
                  : "Stickers are draggable on desktop"}
              </span>
            )}
          </div>

          {/* Playful Tilted Sticker Field */}
          <div className="my-5 flex min-h-[145px] flex-wrap items-center justify-center gap-3 py-2 sm:justify-start">
            {SKILL_STICKERS.map((sticker) => {
              const isSelected = sticker.id === activeSticker.id;
              const pos = offsets[sticker.id] ?? { x: 0, y: 0 };
              const z = zOrder[sticker.id] ?? (isSelected ? 15 : 1);

              return (
                <button
                  key={sticker.id}
                  type="button"
                  onPointerDown={(e) => handlePointerDown(sticker, e)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onClick={() => setActiveSticker(sticker)}
                  aria-pressed={isSelected}
                  style={{
                    transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${sticker.tilt}deg)`,
                    zIndex: z,
                  }}
                  className={`group relative inline-flex select-none cursor-grab items-center gap-2 px-3.5 py-2 transition-shadow duration-200 hover:shadow-md active:cursor-grabbing ${stickerClasses(
                    sticker,
                    isSelected
                  )}`}
                >
                  <span className="font-mono text-xs font-semibold tracking-tight">
                    {sticker.name}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-wider opacity-65">
                    {sticker.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pinned Archival Proof Ticket for the Active Sticker */}
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 shadow-xs">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                <span className="uppercase tracking-wider text-[var(--color-accent-text)]">
                  {activeSticker.name} · {activeSticker.tag}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-foreground)] sm:text-sm">
                {activeSticker.proof[locale]}
              </p>
            </div>

            {activeSticker.href && (
              <Link
                href={activeSticker.href}
                className="inline-flex shrink-0 items-center gap-1 border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-[10px] text-[var(--color-accent-text)] transition-colors hover:border-[var(--color-accent-text)]"
              >
                <span>{isId ? "Lihat bukti" : "See proof"}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
