# Sandesh Reddy — Portfolio

A premium, recruiter-focused personal portfolio for **Kondreddy Nava Sandesh Reddy** —
Computer Science undergraduate, AI/ML engineer, and published IEEE researcher.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**,
and a small **shadcn/ui-style** component library (Button, Card, Badge, Separator).

---

## 1. Design concept

The visual identity is built around a **"signal" motif** — a thin animated waveform
(`components/signal-trace.tsx`) that runs through the hero, section dividers, the
footer, and reappears as a literal audio waveform on the EchoSync project card. The
idea ties together the threads that run through Sandesh's work: turning noisy
signals (audio, ECG/vitals, vision, behaviour) into clean decisions.

**Color system** (defined in `app/globals.css` as HSL CSS variables, dark mode default):

| Token | Dark mode | Light mode | Use |
|---|---|---|---|
| `--background` | `#0b0e14` (218° 27% 6%) | `#f7f8fa` (220° 25% 98%) | Page background |
| `--surface` | `#171b24` (215° 23% 10%) | `#ffffff` | Cards, panels |
| `--foreground` | `#f4f1ea` (43° 28% 95%) | `#0e1320` | Primary text |
| `--muted-foreground` | `#9aa3b5` (217° 13% 60%) | `#5d6675` | Secondary text |
| `--border` | `#262b35` (214° 19% 17%) | `#e4e7ec` | Borders/dividers |
| `--accent` | `#eb9048` (26° 87% 62%) | `#d9650f` | Primary accent (signal amber) — CTAs, links, highlights |
| `--accent-2` | `#4ad4c4` (171° 61% 59%) | `#1f8f7c` | Secondary accent (signal teal) — vitals/data accents |

**Typography** (self-hosted via `@fontsource`, no external font requests):
- **Display** — Space Grotesk (headings, nav logo, big numbers)
- **Body** — Inter (paragraphs, UI text)
- **Mono** — JetBrains Mono (dates, tags, eyebrow labels, metrics — reinforces the "data/engineer" identity)

---

## 2. Folder structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, JSON-LD, theme provider
│   ├── page.tsx             # Assembles all sections in order
│   ├── globals.css          # Tailwind layers + design tokens (color system)
│   ├── sitemap.ts            # /sitemap.xml
│   ├── robots.ts             # /robots.txt
│   ├── icon.tsx               # Favicon (generated PNG)
│   ├── apple-icon.tsx          # Apple touch icon
│   └── opengraph-image.tsx      # Dynamic OG/social preview image
│
├── components/
│   ├── navbar.tsx            # Sticky nav, scroll-aware, mobile menu
│   ├── hero.tsx                # Hero section
│   ├── about.tsx                # About + "readout" stats card
│   ├── skills.tsx                 # Categorized skills grid
│   ├── projects.tsx                # Featured projects (incl. EchoSync waveform viz)
│   ├── research.tsx                  # Publications / research section
│   ├── leadership.tsx                 # Leadership & involvement timeline
│   ├── achievements.tsx                # Achievements & honors grid
│   ├── certifications.tsx               # Certifications grid by category
│   ├── education.tsx                     # Education timeline
│   ├── contact.tsx                        # Contact section + mailto form
│   ├── footer.tsx                          # Footer with nav + status + socials
│   ├── signal-trace.tsx                     # Signature animated waveform/divider
│   ├── section-heading.tsx                   # Shared "eyebrow + title + lede" heading
│   ├── scroll-progress.tsx                    # Top scroll progress bar
│   ├── back-to-top.tsx                         # Floating back-to-top button
│   ├── theme-provider.tsx / theme-toggle.tsx    # Dark/light mode (next-themes)
│   └── ui/
│       ├── button.tsx    # shadcn-style button (cva variants)
│       ├── card.tsx       # Card primitives
│       ├── badge.tsx       # Badge with accent/accent2/outline variants
│       └── separator.tsx    # Divider
│
├── data/
│   └── portfolio.ts        # ⭐ SINGLE SOURCE OF TRUTH for all content
│
├── lib/
│   └── utils.ts             # `cn()` class-merging helper
│
├── public/
│   └── resume.pdf            # Downloadable résumé (from the uploaded PDF)
│
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

### The most important file: `data/portfolio.ts`

Every section reads from this single file — personal info, stats, skills, projects,
publications, leadership, achievements, education, certifications, languages, and
nav links. **To update content (new project, new certification, fixed CGPA, etc.),
edit this file only** — no component code needs to change for content updates.

---

## 3. Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build
npm run start
```

Requires Node.js 18.18+ (Node 20/22 recommended).

> **Note on fonts:** fonts are self-hosted via `@fontsource/*` packages (installed via
> npm), not fetched from Google Fonts at build time. This makes the build reliable in
> sandboxed/offline CI environments and avoids any external font requests in
> production (better privacy + performance).

---

## 4. Component hierarchy

```
RootLayout
├── ThemeProvider (next-themes, default dark)
├── ScrollProgress
├── Navbar
└── <page>
    Home
    ├── Hero
    ├── About
    ├── Skills
    ├── Projects        ← EchoSync card renders an SVG audio-waveform visualization
    ├── Research
    ├── Leadership
    ├── Achievements
    ├── Certifications
    ├── Education
    └── Contact
├── Footer
└── BackToTop
```

Every section component:
- Uses `SectionHeading` for a consistent eyebrow/title/lede pattern
- Uses Framer Motion `whileInView` for scroll-triggered fade/slide-in animations
  (`viewport={{ once: true }}` — animations run once, no repeated jank on scroll-back)
- Pulls its content exclusively from `data/portfolio.ts`

---

## 5. SEO

- **Metadata** (`app/layout.tsx`): title template, description, keywords, canonical URL,
  Open Graph + Twitter cards.
- **JSON-LD structured data**: a `Person` schema (name, affiliation, skills, social
  links) is embedded in `<head>` for rich results.
- **Dynamic OG image** (`app/opengraph-image.tsx`): generates a 1200×630 social preview
  card with name, role, and a waveform graphic — no static image asset needed.
- **Favicons** (`app/icon.tsx`, `app/apple-icon.tsx`): generated programmatically.
- **`sitemap.xml` / `robots.txt`**: auto-generated via `app/sitemap.ts` / `app/robots.ts`.

### ⚠️ Before deploying, update the placeholder domain

`https://sandeshreddy.dev` is used as a placeholder in three files:
- `app/layout.tsx` (`siteUrl`, `metadataBase`)
- `app/sitemap.ts`
- `app/robots.ts`

Replace it with your real domain (or your Vercel `*.vercel.app` URL) once you have one.

---

## 6. Deployment (Vercel — recommended)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables required.
4. Click **Deploy**. Vercel will run `npm install && npm run build` automatically.
5. Once live, update the `siteUrl` constants mentioned above to your real domain and
   redeploy (or set up a custom domain in Vercel's dashboard first, then update).

### Alternative: any Node host (Render, Railway, Fly.io, etc.)

```bash
npm install
npm run build
npm run start   # serves on port 3000 by default
```

### Static export

This site has **no server-side data fetching, API routes, or middleware** — every page
is statically generated. If your host requires a static export, you can add
`output: "export"` to `next.config.mjs`. Note that the dynamic icon/OG-image routes
(`app/icon.tsx`, `app/apple-icon.tsx`, `app/opengraph-image.tsx`) would need to be
swapped for static files in `/public` in that case, since `ImageResponse` routes
require a server runtime.

---

## 7. The contact form

The contact form (`components/contact.tsx`) currently builds a `mailto:` link with the
visitor's name, email, and message pre-filled — **no backend required**, but it depends
on the visitor having a configured email client.

**For a more reliable "real" form**, wire it up to one of:
- **[Formspree](https://formspree.io/)** — drop-in `<form action="https://formspree.io/f/...">`, free tier available.
- **[Resend](https://resend.com/)** + a Next.js Route Handler (`app/api/contact/route.ts`) — a few lines of code, generous free tier.
- **[EmailJS](https://www.emailjs.com/)** — client-side only, no backend needed.

---

## 8. Recruiter-readiness checklist & suggestions

This site is built to be **complete and deployable as-is**, but a few additions —
none of which were available in the source resume/CV — would make it even stronger:

### High-impact, easy additions
1. **Per-project GitHub links.** All four "View on GitHub" links currently point to
   the profile root (`github.com/Sandesh-Reddy`) since specific repo URLs weren't
   provided. Push each project to its own repo and update the `links` array for that
   project in `data/portfolio.ts`.
2. **Live demos.** Even a Streamlit/Hugging Face Space link for EchoSync or the waste
   classifier would let recruiters interact with your work directly — add to the same
   `links` array (the UI already supports multiple links per project).
3. **Profile photo.** A small circular photo in the Hero or About section adds a human
   touch for recruiters. Drop an image into `public/` and add an `<Image>` to
   `hero.tsx` or `about.tsx`.
4. **Coding profile links** (LeetCode, Codeforces, Kaggle, HackerRank). If you're
   active on any of these, add them to `personalInfo` and the footer/contact socials —
   strong signal for SDE-focused recruiters.

### Nice-to-have, for a true "stand out" edge
5. **Project case-study pages.** Turn the EchoSync and Federated Learning projects into
   dedicated `/projects/[slug]` pages with architecture diagrams, code snippets, and
   results — the `slug` field is already in the data model, ready for this.
6. **A short "Now" line** in the hero (e.g. "Currently: applying for Summer 2026
   research internships, incl. IIT Ropar") — your CV mentions this specific goal, and
   surfacing it helps the right people self-select.
7. **Testimonials/recommendations** from your two faculty references — even one or two
   short quotes (with permission) add third-party credibility. A `testimonials`
   array + small carousel would slot in well after Leadership.
8. **GitHub contribution graph / stats** via a widget (e.g. github-readme-stats) in the
   About or Skills section — quick visual proof of activity.
9. **Analytics** — add [Vercel Analytics](https://vercel.com/analytics) (`@vercel/analytics`,
   one line in `layout.tsx`) to see which projects recruiters spend time on.
10. **Blog/notes section** — even 2–3 short technical write-ups (e.g. "What I learned
    building EchoSync's recommendation engine") demonstrate communication skills and
    give research labs more to evaluate.

---

## 9. Accessibility & performance notes

- Semantic landmarks (`header`, `main`, `footer`, `nav`) and one `<h1>` per page (Hero).
- All interactive elements have visible focus states (`focus-visible:ring-2`).
- Color contrast: body text uses `--foreground`/`--muted-foreground` against
  `--background`/`--surface`, both tuned for WCAG AA in both themes.
- `prefers-reduced-motion` is respected by Framer Motion's defaults for users with
  motion sensitivity (animations degrade gracefully).
- No layout-shifting external font loads (self-hosted via `@fontsource`).
- First Load JS is ~148 kB for the homepage — all sections render from a single static
  page, no client-side data fetching.

---

## 10. Updating content — quick reference

| What to change | Where |
|---|---|
| Name, tagline, bio, availability, social links | `data/portfolio.ts` → `personalInfo` |
| "Readout" stats (CGPA, paper count, etc.) | `data/portfolio.ts` → `stats` |
| Skills | `data/portfolio.ts` → `skillGroups` |
| Projects (incl. links, metrics, tech tags) | `data/portfolio.ts` → `projects` |
| Publications/research | `data/portfolio.ts` → `publications` |
| Leadership/involvement timeline | `data/portfolio.ts` → `leadership` |
| Achievements/honors | `data/portfolio.ts` → `achievements` |
| Education timeline & coursework | `data/portfolio.ts` → `education` |
| Certifications | `data/portfolio.ts` → `certifications` |
| Résumé file | Replace `public/resume.pdf` |
| Colors | `app/globals.css` (`:root` and `.dark` HSL variables) |
| Fonts | `app/layout.tsx` (`@fontsource` imports) + `app/globals.css` (`--font-*` vars) |

---

Built with Next.js, TypeScript, Tailwind CSS, Framer Motion & shadcn/ui-style components.
