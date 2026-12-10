# Dr. Sanskriti — Professional Portfolio

Static portfolio website for Dr. Sanskriti (BAMS), built with **React 19 + TypeScript + Vite** and
deployed to **GitHub Pages** at <https://drsanskriti.github.io>. No backend or database — enquiries
from the contact form are emailed to `docsans.ti@gmail.com` through [FormSubmit](https://formsubmit.co).

## Quick start

```bash
nvm use            # Node 22 (see .nvmrc)
npm install
npm run dev        # http://localhost:5173
```

| Script            | What it does                                         |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Local dev server with hot reload                     |
| `npm run build`   | Type-check and build to `dist/`                      |
| `npm run preview` | Serve the production build locally                   |
| `npm run check`   | Type-check, lint, format check and tests (CI parity) |
| `npm test`        | Unit and component tests (Vitest + Testing Library)  |
| `npm run format`  | Format all files with Prettier                       |

## Updating content

All text lives in **`src/content/`** and is typed by `src/types/content.ts`. You never need to touch
components to change what the site says.

| File              | Controls                                                                            |
| ----------------- | ----------------------------------------------------------------------------------- |
| `profile.ts`      | Name, intro, highlights, About story, LinkedIn, CV, photo                           |
| `education.ts`    | Degrees, and certificates / awards / workshops                                      |
| `experience.ts`   | Clinical postings                                                                   |
| `community.ts`    | Health camps and outreach (name → role → location → date → contribution → evidence) |
| `interests.ts`    | Beyond Academics (page is hidden from the menu until it has entries)                |
| `aspirations.ts`  | Future Aspirations                                                                  |
| `consultation.ts` | Consultation areas, disclaimer, enquiry types                                       |
| `navigation.ts`   | Menu order, page titles and SEO descriptions                                        |

Optional fields (graduation year, dates, evidence, LinkedIn, CV, photo, registration number) are
simply hidden when absent, so only verified details appear publicly.

**Adding documents and photos:** put files in `public/documents/` or `public/images/`, then reference
them, e.g. `evidence: [{ label: 'Degree certificate', href: '/documents/bams-degree.pdf' }]` or
`photo: { src: '/images/sanskriti.jpg', alt: 'Portrait of Dr. Sanskriti' }`.

## Contact form

`src/lib/enquiry.ts` validates input and posts JSON to FormSubmit (`siteConfig.formEndpoint` in
`src/config/site.ts`). It includes a honeypot for spam and falls back to a pre-filled `mailto:` link
if sending fails.

**One-time activation:** the first submission from the live site triggers an email from FormSubmit to
`docsans.ti@gmail.com`. Click **Activate Form** in it — later enquiries are delivered directly.
FormSubmit then offers a random alias; put it in `formEndpoint` to hide the address from the page source.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: install → type-check → lint → format check →
tests → build → deploy to GitHub Pages. Pull requests run the checks without deploying.

One-time setup: **Repository → Settings → Pages → Build and deployment → Source: GitHub Actions**.

Client-side routes (e.g. `/education`) work on GitHub Pages because the build copies `index.html`
to `404.html`. To deploy as a project site instead of the user site, build with
`VITE_BASE_PATH=/<repo-name>/`.

## Project structure

```
src/
  components/
    contact/      Contact form (+ tests)
    layout/       Header (responsive menu), Footer, Layout
    ui/           Design-system primitives: Button, Card, Section, PageHero, Icon…
  config/         Site-wide settings (URL, email, form endpoint)
  content/        All site copy — edit here
  hooks/          usePageMeta (title, description, canonical per route)
  lib/            Enquiry validation & submission (+ tests), helpers
  pages/          One file per route, lazy-loaded except Home
  styles/         Global tokens (colours, type, spacing) and base styles
  types/          Content model interfaces
```

## Quality

- Strict TypeScript (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- ESLint with `typescript-eslint` strict type-checked rules, React Hooks rules, Prettier
- Accessible: skip link, semantic landmarks, labelled form fields with inline errors, visible focus,
  keyboard-operable menu (Escape to close), `prefers-reduced-motion` respected
- Self-hosted fonts (no third-party requests), route-level code splitting, SEO metadata, sitemap,
  JSON-LD `Person` schema and social share image
