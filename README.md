# Lenny Kidavi — portfolio

The personal site of **Lenny Kidavi**: Computer Science student at CUEA in Nairobi, independent developer who designs and builds products end to end, and hackathon winner working toward machine learning engineering.

**Live:** [lennydev.vercel.app](https://lennydev.vercel.app) · [CV](https://lennydev.vercel.app/cv) · [GitHub profile](https://github.com/chillyreward)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/home-dark.jpg">
  <img src="docs/readme/home.jpg" alt="Homepage: the KIDAVI wordmark across a monochrome portrait">
</picture>

## What's on it

| Section | Projects |
|---|---|
| **Products and experiments** | [Saka](https://lennydev.vercel.app/work/saka) (local services marketplace, founder) · [SmartChama](https://lennydev.vercel.app/work/smart-chama) (chama savings, hackathon winner, becoming Akibora) · [Dogear](https://lennydev.vercel.app/work/dogear) (Spotify shuffle that remembers your place) · [Gikuyu Translator](https://lennydev.vercel.app/work/gikuyu-translator) |
| **Client work** | [Allenet Bakers](https://lennydev.vercel.app/work/allenet-bakers) (rebrand and website) · [NeuroGrowth](https://lennydev.vercel.app/work/neuro-growth) · [Oppolia Woodworths Kenya](https://lennydev.vercel.app/work/oppolia) · [Sucre Bushworks](https://lennydev.vercel.app/work/sucre-bushworks) |
| **Currently building** | Saka for Android · Akibora redesign · a property advisory web app · a 3D interior design tool |
| **Hackathons** | 1st place, Red, White & Build US–Kenya Hackathon (U.S. Embassy Kenya, Feb 2026) · 2nd place, Beorchild |

Each project has a case study at `/work/<slug>` with its story, role, stack and screenshots. The CV at `/cv` is rendered from the same content and exported as a two-page PDF.

## Design

An original design system inspired by Frank Herbert's *Dune*: one desert, four realms, and a night mode.

| Realm | Where | Look |
|---|---|---|
| **Arrakis** | Hero, about, contact, currently building, footer | Sand `#D9CBB0`, shadow-brown ink, Ibad-blue accent |
| **Atreides** | Own products and experiments | Deep forest slate `#141C18`, hawk-gold marker |
| **Corrino** | Client work, CV | Imperial parchment `#F5F0E6`, violet-slate ink, imperial gold |
| **Fremen** | Hackathons | Stillsuit grey `#2A2D2E`, sand-gold marker |

- **Modes:** Arrakis (light, default) and Giedi Prime (dark, pure black and white). The toggle reveals the new mode as a growing circle.
- **One typeface:** Archivo, using its width axis for the monumental `KIDAVI` wordmark.
- **Motion, kept small:** a heat-haze reveal on the hero, hero depth on scroll, a realm compass in the header, `Ctrl+K` search. All of it respects `prefers-reduced-motion`.
- **Glyphs are original geometric SVGs.** No film stills, logos or house crests. Epigraphs are short, attributed Frank Herbert quotes.

## Stack

- Next.js 14 (App Router, Server Components, Server Actions), React 18, TypeScript (strict)
- Tailwind CSS 3 with CSS variables generated from typed tokens (`src/design/tokens.ts`)
- Zod schemas for every content file
- Contact form: Resend for email, Upstash Redis for rate limiting, honeypot and time-trap spam checks
- Playwright end-to-end tests and axe accessibility checks
- Vercel (Analytics and Speed Insights), deployed from `main`

## Run it

Needs Node 20.

```bash
git clone https://github.com/chillyreward/DunePortfolio.git
cd DunePortfolio
npm ci
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | Builds tokens, checks contrast and builds the image manifest, then `next build` |
| `npm run content:check` | Lists open `TODO(lenny)` items and missing images |
| `npm run cv:pdf` | Builds, starts the site and prints `/cv` to `public/documents/lenny-kidavi-cv.pdf` |
| `npm run cv:check` | Checks the PDF is at most two pages and contains the right facts |
| `npm run test:e2e` | Playwright tests (content, navigation, realms, contact, accessibility) |
| `npx tsc --noEmit` · `npm run lint` | Type check and lint |

### Environment variables

| Variable | Needed | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URL, e.g. `https://lennydev.vercel.app` |
| `RESEND_API_KEY` | Production | Sends contact form messages |
| `CONTACT_TO` | Yes | Inbox for messages (`lennykidavik@gmail.com`) |
| `CONTACT_FROM` | Yes | Sender, e.g. `Lenny Kidavi Portfolio <onboarding@resend.dev>` |
| `CONTACT_DRY_RUN` | Dev and tests | `1` logs messages instead of sending |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional | Rate limiting; skipped if unset |

## Editing content

All copy lives in `src/content/`, never in components:

| File | What |
|---|---|
| `profile.ts` | Bio, contact links, education, portraits |
| `projects.ts` | Every project: summary, story, role, stack, links, screenshots, `publish` and `featured` flags |
| `now.ts` | The "Currently building" list |
| `home.ts` | Which projects show on the homepage, in order |
| `hackathons.ts` | Hackathons, teams, prizes, photos |
| `skills.ts`, `cv.ts`, `epigraphs.ts` | Skills, CV text, Dune quotes |

To add a project: put screenshots in `public/images/projects/<slug>/` (`cover.webp`, `capture-desktop.webp`, `capture-mobile.webp`), add the slug to `ProjectSlugSchema` in `schema.ts`, add the entry to `projects.ts`, run `npm run images:manifest`, then rebuild the CV with `npm run cv:pdf`.

**Rule:** never invent facts, metrics, dates, awards or testimonials. Unknown values stay `null` with a `// TODO(lenny)` note. The full brief is in [`docs/portfolio/00-brief.md`](docs/portfolio/00-brief.md).

## Credits

Design and code by Lenny Kidavi. *Dune* quotes © the Frank Herbert estate, used as short attributed epigraphs. Photos and case study text © Lenny Kidavi.
