# PRD: Fariel's Portfolio Website (v1.1, design locked)

| Field | Value |
|---|---|
| Owner | Muhammad Fariel Zaky Faheza ("Fariel") |
| Status | Design locked, ready for Next.js scaffold |
| Target roles | Mobile (Flutter) / Frontend engineer, UI-focused → Full-stack |
| Career stage | Informatics student, UPN "Veteran" Yogyakarta (2024–present), GPA 3.69 |
| Immediate goal | **Internship** (confirmed) |
| Languages | English (default), Bahasa Indonesia |
| Environment | **Local development first**; hosting/domain decided later |

> [!NOTE]
> **What changed in v1.1:** visual direction locked in — calm, artistic **editorial** aesthetic with **Instrument Serif** + **Instrument Sans** + **Geist Mono**, dual **Paper** (warm cream `#F1ECE2`) and **Black** (`#060606`) modes with a theme toggle, and a **stronger botanical Sage** accent (`#36692C` on Paper, `#7CB369` on Black). Full tokens saved to `design-system/`.

---

## 1. Problem and Goal

Recruiters see hundreds of student candidates. The portfolio needs to **prove UI and engineering skill within about 30 seconds** and make it easy to act (download the resume, contact, open a live demo).

**Primary goal:** Get more internship and junior interview invitations for mobile, frontend and full-stack roles.

**Secondary goals:**
- The site itself is a **web/React proof**, alongside SIAGA (vanilla web) and SEHATYUK (Flutter).
- Show leadership and communication (lab assistant, project lead, organization roles). Many student portfolios don't show these.
- Easy to update as new projects come in.

## 2. Positioning and Narrative

**Story:** *A student developer who builds useful apps for real local problems (emergencies, health, irrigation) and can also lead and teach.*

**Headline (EN):**
> *"Hi, I'm Fariel — a Flutter & web developer building apps for real-world problems."*

**Headline (ID):**
> *"Halo, saya Fariel — developer Flutter & web yang membangun aplikasi untuk masalah nyata."*

**Sub-line:** *"Informatics student at UPN "Veteran" Yogyakarta. I design the UI, write the code, and lead the team when needed."*

**Proof points to show in the hero or About section** (pick 3)
- 🧑‍🏫 Laboratory Assistant, teaching algorithms & data structures (C++)
- 📱 Mobile Development Division, IT Club UPNVY
- 🎤 Head of Committee, AMD Tech Gen x UPNVY seminar (with AMD Indonesia)
- 🎓 GPA 3.69 / 4.00

## 3. Project Strategy

| Tier | Project | Stack | Tag | Live proof |
|---|---|---|---|---|
| ⭐ Flagship | **SIAGA**: emergency facility finder + SOS (DIY region) | HTML, CSS, JavaScript, Leaflet.js, local `data.json` | Web · Geospatial · Team of 2 (main dev) | **Live site** (static hosting) |
| ⭐ Flagship | **SEHATYUK**: health article app | Flutter/Dart, NewsAPI, SharedPreferences, flutter_dotenv, Firebase, Figma | Mobile · Team Lead | Phone-mockup video, APK, Figma |
| ⭐ Flagship (post-launch) | **This portfolio** | Next.js, TypeScript, Tailwind, Motion | Web · Frontend | The site itself |
| More work | **SPK Fuzzy Irigasi** | Python, Streamlit, Fuzzy Mamdani | AI · Algorithm | Streamlit Community Cloud link |
| More work | **Customer Segmentation** | Python, Jupyter, RFM, K-Means | AI/ML · Data | Rendered notebook + chart |
| ~~Removed~~ | ~~IoT Flood Early Warning~~ | | Not on target path | Stays on GitHub only |

> [!IMPORTANT]
> With the IoT project removed, there are **2 flagships + the portfolio**. That's enough to launch, but a **third mobile or frontend project** would make the portfolio much stronger. Your CV mentions "productivity applications" and "financial management systems". If those exist, they could fill the gap (see §13).

### SIAGA: what to highlight
- **My role:** *Main developer in a team of 2. Built most of the app: map, facility search, SOS flow.* (Credit your friend's part specifically.)
- **Real live demo**: it's a static website, so it can be hosted for free. A recruiter can open it and press SOS. A live demo is better than any APK.
- Demo moments: finding the nearest facility on the map → SOS → alert popup + WhatsApp message + alarm sound.
- Technical decisions to write about: why `data.json` (works offline-first, no backend cost), why Leaflet (lightweight, open source, no paid map API), how nearest-facility distance is calculated, how the alarm is played in the browser, how the WhatsApp handoff works.
- Before deploying: keep the map attribution visible (required by OpenStreetMap tiles). If any other API (routing, geocoding) uses a key, **restrict it by domain**, because keys in frontend JS are visible to anyone.
- Portfolio extra: the SOS button easter egg on the portfolio links straight to the live SIAGA demo.

### SEHATYUK: what to highlight (team lead story)
- **My role:** *Started the project and built the base (project structure, setup, core architecture). Split the work into 3 parts across the team. Built the **Login** and **Home** screen UI.*
- That's a **leadership + architecture** story, which is rare for a student. Interviewers will like "I set up the base so 3 people could work in parallel".
- Show Figma → Flutter comparisons of the Login and Home screens.
- Credit teammates clearly (e.g. "Firebase Auth/Firestore: [teammate]").
- NewsAPI's free plan blocks browser requests outside `localhost`, so use a video + APK instead of a web build.

### Case study template (flagships)
1. **TL;DR**: one sentence · role · team size · duration · stack
2. **Problem**: why it matters (local context)
3. **My role**: exactly what *I* did
4. **Process**: Figma/wireframes → UI → architecture
5. **Key features**: GIFs/videos
6. **Technical challenges and decisions**: 2–3 real ones
7. **Outcome, lessons learned, what I'd do next**
8. Links: Repo · Live demo / APK · Figma

## 4. Repo Polish Checklist

- [ ] **SIAGA**: deploy as a static site; README with screenshots, GIF of the SOS flow, live link; restrict the API key
- [ ] **SEHATYUK**: README with screenshots + GIF, team roles section, APK on GitHub Releases
- [ ] **SPK Fuzzy**: deploy to Streamlit Community Cloud; README with live link
- [ ] **Customer Segmentation**: README with a segments chart and a "business takeaway" summary
- [ ] No secrets committed (API keys, `.env`)
- [ ] Pin the best repos; GitHub profile README linking to the portfolio

## 5. Target Users

| Persona | What they want | Time spent | What the site must do |
|---|---|---|---|
| **HR / Recruiter** | Role fit, availability, education, resume | 10–30 s | Clear headline, Resume button, "Open to internship" badge, contact |
| **Hiring manager / Engineer** | Code quality, depth, decisions | 2–10 min | Case studies, live demos, GitHub, clean repo |
| **Peers / Lecturers / Community** | Connection | Varies | Shareable links, good preview cards |

## 6. Success Metrics

- Lighthouse score **≥ 90 on Performance, ≥ 95 on Accessibility, Best Practices and SEO** (mobile).
- LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- Resume downloads, contact form submissions, live demo clicks are tracked (once deployed).
- 0 broken links; all pages pass a manual mobile check.

## 7. Scope

### MVP (v1)
1. **Hero**: headline (§2), CTAs (Resume · Projects · Contact), socials, "Open to internship" badge, signature visual (§9).
2. **Featured Projects**: SIAGA + SEHATYUK flagship sections + a "More work" grid; filters (Mobile / Web / AI).
3. **Case Study pages** (MDX) following the §3 template.
4. **About**: short story, photo, proof points, what drives you.
5. **Experience Timeline** (§8).
6. **Skills** (§8). **No percentage bars.**
7. **Certifications**: Dicoding certificates with verification links.
8. **Resume**: downloadable PDF (EN + optional ID).
9. **Contact form**: validated, spam-protected, sends email, success/error states.
10. **Dark / Light mode**, follows system setting, persists.
11. **i18n EN / ID**: `/en`, `/id`, language switcher.
12. **SEO**: meta, OG images, sitemap, robots, JSON-LD `Person`.
13. **Custom 404**.

### Post-MVP
- Portfolio case study page
- Blog (e.g. "What teaching C++ algorithms taught me", "Building an SOS flow on the web")
- UI micro-interaction playground, command palette (⌘K), guestbook, testimonials (lab supervisor / teammates)

## 8. Content (from CV)

### Experience Timeline
Grouped into tabs or filters, most relevant first.

**Work**
| Role | Org | Period |
|---|---|---|
| Laboratory Assistant | Dept. of Informatics Laboratory, UPNVY | Aug 2025 – Present |

**Organizations (featured)**
| Role | Org | Period | Highlight |
|---|---|---|---|
| Academic Research Staff | HIMATIF (Himpunan Mahasiswa Prodi Teknik Informatika) | Apr 2026 – Present | Coordinated GEMASTIK 2026 delegations; **Head of Committee, AMD Tech Gen x UPNVY** (with AMD Indonesia) |
| Mobile Development Division Member | IT Club UPNVY | May 2026 – Present | Flutter team projects, Git/GitHub workflow |
| Student Mentor | PKKBN Informatics Orientation 2025 | Aug 2025 – Jan 2026 | Mentored freshman groups |

**Other involvement** (collapsed / compact list): Thanks Party Informatics 2024 (PR / Liaison Officer), Gathering Informatics 2024 (Event Ops), Pekanbaru Cup 2024 (Logistics).

**Education:** UPN "Veteran" Yogyakarta, B.Sc. Informatics, Aug 2024 – Present, GPA 3.69/4.00.

**Certifications:** Dicoding: *Belajar Dasar Pengembangan Aplikasi Mobile* (Jul 2026), *Memulai Pemrograman dengan Dart* (Feb 2026).

### Skills (grouped, with icons)
| Group | Skills |
|---|---|
| Mobile | Flutter, Dart, SharedPreferences, Firebase (Auth/Firestore basics) |
| Web / Frontend | HTML, CSS, JavaScript, REST APIs, *Next.js/React/TypeScript (via this portfolio)* |
| Languages & CS | C++ (algorithms, data structures), Python |
| AI / Data | Fuzzy logic (Mamdani), K-Means, Jupyter, Streamlit |
| Tools & Design | Git/GitHub, Figma, VS Code |
| Soft skills | Teaching/mentoring, public speaking, event leadership, communication |

### Profile photo
- **Received:** a formal portrait (white shirt, plain grey background, neutral expression).
- **Good for:** looking professional and trustworthy. The plain background makes it **easy to cut out**.
- **How it's styled in the editorial design:** framed as a slightly tilted monochrome gallery plate (`Fig. 01 — Fariel · 2026`) with subtle warm toning and a hairline border — blends naturally with both Paper and Black modes.
- **Optional later:** a more relaxed photo (slight smile, natural light, maybe at a laptop) feels warmer and more approachable on a portfolio. Keep this formal one for the CV and LinkedIn.
- Export as optimized AVIF/WebP via `next/image`; keep the original out of the public repo if you prefer.

### Contact info on the site
- ✅ Email, LinkedIn (`linkedin.com/in/farielzaky`), GitHub (`github.com/farielzky`), contact form
- ❌ **Don't publish your phone number** on the public site (spam and scraping risk). Keep it on the PDF resume only.

## 9. Design Direction: "Editorial & Calmly Artistic" (Locked)

Full design system & three-layer tokens live in `design-system/MASTER.md`, `design-system/tokens.json`, and `design-system/tokens.css`.

**Rule:** GPU-friendly, gentle motion only (CSS transforms/opacity, Motion, light SVG stroke draw). No heavy 3D or loud gimmicks.

**Visual identity**
- **Themes (with toggle):** **Paper** (`#F1ECE2` warm book paper, `#151311` charcoal ink) & **Black** (`#060606` gallery black, `#ECE7DE` warm cream ink), subtle static SVG film grain overlay, hairline borders.
- **Accent (Botanical Sage, enriched):** `#36692C` text / `#4A803D` decorative stroke on Paper (5.55:1 contrast); `#7CB369` on Black (8.21:1 contrast).
- **Typography:** **Instrument Serif** (regular + italic display headings) · **Instrument Sans** (body) · **Geist Mono** (folio labels, coordinates, index numbers).

**Signature interactions & content richness**
- **Editorial folio header & hero:** `PORTFOLIO — VOL. 01 · YOGYAKARTA · 7.79°S 110.37°E`, slow fade-blur rotating word (`mobile · web · thoughtful`), animated hand-drawn sage oval around *real*, tilted monochrome portrait plate (`Fig. 01 — Fariel`).
- **Selected Work index + Case Studies:** clean hairline index rows with smooth cursor-following previews on desktop and rich inline preview cards on mobile; clicking any row opens a richly decorated Case Study page (device frames, real screenshots/screen recordings, Figma → code comparisons, technical decisions, and an interactive **SIAGA SOS button** demo widget).
- **Editorial About, Skills, Experience & Certs:** pull-quote with drop cap, hairline stats, categorized skills with Lucide vector icons (no percentage bars), tabbed experience timeline (Work / Organizations / Education / Activities), and verified Dicoding certifications.
- **Performance budget:** homepage JS ≤ ~150 KB gzipped; self-hosted local fonts via `next/font/local`; `next/image` (AVIF/WebP); all motion disabled/simplified under `prefers-reduced-motion`.

## 10. Tech Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js (App Router) + TypeScript** |
| Styling | **Tailwind CSS** + CSS variable theme tokens |
| UI primitives | **shadcn/ui** (Radix) |
| Animation | **Motion**; **GSAP + ScrollTrigger** only for the sticky showcase; Lenis (optional) |
| i18n | **next-intl** |
| Theme | **next-themes** |
| Content | **MDX** (Velite or Content Collections) + typed JSON/TS for timeline, skills, certs |
| Contact | Server Action + Zod + React Hook Form + Resend (works locally with an API key) |
| Quality | ESLint, Prettier, Playwright smoke tests, Lighthouse (local first, CI later) |

## 11. Environment and Deployment

- **Now:** everything runs locally (`npm run dev`). The contact form can log to the console or use a Resend test key.
- **Later:** Vercel + custom domain. Domain ideas that match your handles: `farielzaky.dev`, `fariel.dev`, `farielzaky.com`, `farielzaky.my.id`. Check the **GitHub Student Developer Pack** for a free first-year domain.
- Consider making handles consistent: GitHub is `farielzky` and LinkedIn is `farielzaky`.

## 12. CV Improvement Suggestions (optional, but high impact)

The portfolio and CV should tell the same story.

1. **Add a "Projects" section** to the CV (SIAGA, SEHATYUK, SPK Fuzzy) with 1–2 bullet points each + links. Right now the CV has **no projects**, and for a student, projects are the strongest evidence.
2. **Expand Technical Skills**: add Dart, JavaScript, Git/GitHub, Figma, Firebase, REST API, Streamlit. Move soft skills (Public Speaking, Time Management…) to a separate line.
3. **Align the summary** with the portfolio positioning (mobile/frontend + UI). It currently leads with AI/ML.
4. **Add the portfolio URL** in the header (once deployed).
5. **Make it consistent**: "SERTIFIKASI" → "CERTIFICATIONS"; shorten dates to "Apr 2026 – Present"; add "Indonesian (Native)" under Languages.
6. **Condense minor events** (Thanks Party, Gathering, Pekanbaru Cup) into one "Other Activities" line to make room for projects.

## 13. Open Questions

1. **Third project (not blocking):** the CV mentions *productivity apps* and *financial management systems*. Do those exist? Or the Dicoding mobile course final project, or any IT Club mobile project? If not, the site launches with 2 flagships, with room for a third.

**Resolved:** ✅ Open to internships · ✅ SIAGA: team of 2, main dev, Leaflet.js · ✅ Profile photo received
