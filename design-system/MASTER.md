# Design System — Fariel Portfolio (MASTER)

**Aesthetic:** Calm, artistic editorial — a blend of printed monograph ("Paper") and dark gallery ("Black"), anchored by soft serif typography and an enriched Botanical Sage accent.

## 1. Color System & Verified Contrast

All text pairs pass WCAG 2.2 AA (≥ 4.5:1). Decorative UI elements (scribbles, hairlines, dots) pass ≥ 3:1.

### Paper Mode (Light)
| Token | Hex | Role | Contrast vs. `#F1ECE2` |
|---|---|---|---|
| `--color-background` | `#F1ECE2` | Warm book-paper canvas | — |
| `--color-surface` | `#E9E3D6` | Cards, token bar, photo mat | — |
| `--color-surface-elevated` | `#F7F4ED` | Callouts, hover previews, inputs | — |
| `--color-border` | `#D3CBBC` | Hairline 1px rules | — |
| `--color-foreground` | `#151311` | Primary charcoal ink | 15.74:1 (AAA) |
| `--color-muted-foreground` | `#6B655C` | Captions, metadata, body secondary | 4.90:1 (AA) |
| `--color-accent-text` | `#36692C` | Italic highlights, links, active states | 5.55:1 (AA) |
| `--color-accent` | `#4A803D` | Hand-drawn oval, indicator dots, icons | 4.01:1 (UI AA) |
| `--color-on-accent` | `#F1ECE2` | Text on `#36692C` primary hover | 5.55:1 (AA) |

### Black Mode (Dark)
| Token | Hex | Role | Contrast vs. `#060606` |
|---|---|---|---|
| `--color-background` | `#060606` | Gallery black canvas | — |
| `--color-surface` | `#0E0E0D` | Cards, token bar, photo mat | — |
| `--color-surface-elevated` | `#141413` | Callouts, hover previews, inputs | — |
| `--color-border` | `#262420` | Hairline 1px rules | — |
| `--color-foreground` | `#ECE7DE` | Warm cream ink | 16.45:1 (AAA) |
| `--color-muted-foreground` | `#8F8A82` | Captions, metadata, body secondary | 5.91:1 (AA) |
| `--color-accent` / `--color-accent-text` | `#7CB369` | Italic highlights, oval, links, hover fill | 8.21:1 (AAA) |
| `--color-on-accent` | `#0A0A0A` | Text on `#7CB369` fill | 8.02:1 (AAA) |

## 2. Typography

Self-hosted via `next/font/local` (OFL fonts sourced from `skills/ui-styling/canvas-fonts/`):

| Role | Family | Weight / Style | Usage |
|---|---|---|---|
| Display & Headings | **Instrument Serif** | 400 Regular & 400 Italic | Hero display (`clamp(3rem, 8.2vw, 7.4rem)`), section titles, project titles, pull-quotes |
| Body & UI | **Instrument Sans** | 400, 600, 700 | Paragraphs (16–18px, `leading-relaxed`), buttons, navigation, forms |
| Editorial Captions | **Geist Mono** | 400, 700 | Folio bar (`PORTFOLIO — VOL. 01`), section index (`NO. 01`), dates, coordinates, tags |

**Rule:** Never use emojis as UI icons; use crisp `1.5px` stroke Lucide SVG icons paired with mono/sans labels.

## 3. Texture, Motion & Accessibility

- **Film grain:** Static inline SVG fractalNoise overlay (`pointer-events: none`), `opacity: 0.16` (`multiply`) on Paper and `0.07` (`overlay`) on Black. Zero CPU animation overhead.
- **Signature motion:**
  - Hero word rotator: soft opacity + blur + subtle vertical drift (`800ms`).
  - Hand-drawn SVG oval around *real*: `stroke-dashoffset` draw-in (`1.6s`).
  - Work index hover: title slides `14px` right, turns italic botanical sage, arrow rotates `-45deg`, floating preview card smoothly lerps toward cursor on desktop fine pointers.
  - Scroll reveals: gentle `translateY(18px)` fade-in via `IntersectionObserver`.
- **Accessibility:** `prefers-reduced-motion: reduce` disables all animations/transitions and renders the final state immediately. Visible `2px` focus rings (`--color-ring`), keyboard-navigable rows, semantic landmarks, `44px` minimum touch targets on mobile.

## 4. How the Full Site Expands with Real Content

The preview showed the visual skeleton; the full Next.js site decorates it with rich, recruiter-ready content while keeping the calm editorial rhythm:
1. **Hero:** Folio bar, availability pill, headline, CTA buttons, social links, tilted portrait plate (`Fig. 01 — Fariel`).
2. **Skills Ticker + Categorized Skills Grid:** Slow serif ticker plus an expandable/structured skills index grouped by Mobile, Web/Frontend, Languages & CS, AI/Data, and Design/Tools (with Lucide icons — zero percentage bars).
3. **Selected Work + Dedicated Case Study Pages (`/work/[slug]`):**
   - Homepage index rows with cursor-follow previews (desktop) and clean inline thumbnail cards (mobile), plus category filter pills (`All · Mobile · Web · AI`).
   - Full Case Study pages for **SIAGA** (with an **interactive editorial SOS demo widget** + architecture notes + Leaflet/data.json rationale) and **SEHATYUK** (with Figma → Flutter story, team-lead breakdown, phone mockup frame, APK & repo links), plus clean write-ups for **SPK Fuzzy Irigasi** and **Customer Segmentation**.
4. **About, Experience & Certifications:** Pull-quote with drop cap, stats, tabbed Experience ledger (`Work · Organizations · Education · Activities`), and Dicoding certification rows with credential IDs & verification links.
5. **Contact & Footer:** Validated contact form (Server Action + Zod + spam honeypot), one-click copy email, GitHub/LinkedIn, and downloadable Résumé PDF CTA in both nav and footer.
6. **Bilingual EN / ID (`/en`, `/id`) + Paper/Black Toggle:** Persistent theme toggle and language switcher that keeps visitors on the same page.
