---
artifact_type: implementation_plan
plan_id: qa-portfolio-website-v1
title: Animated personal portfolio for Kishore N (QA Automation Engineer)
status: draft
revision: 1
approved_revision: null
approval:
  state: pending
execution:
  state: not_started
  executing_revision: null
---

[CodeWiki](../../index.md) / [Artifacts](../index.md)

# Animated personal portfolio for Kishore N (QA Automation Engineer)

## Outcome and scope

A fast, polished, animated single-page portfolio that can be linked from the resume. It presents Kishore as a QA Automation Engineer (Playwright, TypeScript, CI/CD, API, performance and accessibility testing). It is deployed on Netlify and replaces or upgrades `kishore-qa-portfolio.netlify.app`, which is listed on the resume.

In scope: design system, 8 sections, animations, responsive layout, accessibility, SEO, a Playwright test suite for the portfolio itself, and deployment.
Out of scope: a backend, a CMS or blog, and any content not in the resume (none is invented). The contact form will use a third-party form service.

Source of truth for content: `attachments/Kishore_N_QA(docx).txt`. Photo: `attachments/Photo.jpg`. Both are in the workspace (the resume was read; the photo is unverified in this plan).

## Approach

### Tech stack (proposed)
| Concern | Choice | Why |
|---|---|---|
| Framework | Vite + React + TypeScript | Fast, and matches the TypeScript skills on the resume |
| Styling | Tailwind CSS + CSS variables for theming | Quick, consistent design tokens |
| Animation | Framer Motion (component and scroll animations), GSAP + ScrollTrigger (timeline sections), Lenis (smooth scroll) | Smooth, high-end motion |
| 3D / visual | Optional react-three-fiber particle or grid background, with a CSS-only fallback | A wow factor that degrades gracefully |
| Icons | lucide-react and simple-icons | Tech logos |
| Contact | Formspree or Netlify Forms, plus mailto | No backend needed |
| Testing | Playwright + TypeScript with POM, axe-core accessibility checks, Lighthouse CI | Demonstrates the skills you are advertising |
| CI/Deploy | GitHub Actions, then Netlify | Matches the resume stack |

### Visual direction: "QA command center"
- Dark theme by default with a light-mode toggle. Neon accent gradient (emerald/cyan to violet) and glassmorphism cards.
- Hero: animated gradient mesh or particles. A typing terminal shows `npx playwright test` running and tests turning green. Headline "QA Automation Engineer", with a rotating tagline (Playwright · TypeScript · CI/CD · API · k6).
- Custom cursor glow, magnetic buttons, and 3D tilt cards on hover.
- Animated counters tied to resume facts: 200+ automated E2E cases, 300+ test cases, 500+ defects tracked, 92+ tests nightly, 13 bug reports.
- A scroll-driven CI pipeline visual (commit → PR smoke → nightly sharded run → Allure on GitHub Pages) for the ShopEase project.
- A "test report" style skills section: skill bars shown as passing test suites, grouped by category.
- Respects `prefers-reduced-motion` and lazy-loads heavy visuals.

### Page structure
1. **Hero**: name, role, short summary, CTAs (Download Resume, GitHub, LinkedIn, Contact), photo with an animated ring/blob.
2. **About**: professional summary, location (open to relocate), notice period, stat counters.
3. **Skills**: Automation, Languages, API, Performance, Methodologies, CI/CD, DB/Tracking, Tools.
4. **Experience**: timeline for DigitalT3 (Aug 2025 – Present) with the 4 achievement blocks.
5. **Projects**: ShopEase QA Framework showcase (stack chips, pipeline animation, links to repo, Allure report and CI). Room for future projects.
6. **Education and Certifications**: B.Tech AI&DS (CGPA 8.3); Playwright 101, Postman Essential Training, IBM SQL.
7. **Contact**: form, email, phone, LinkedIn, GitHub.
8. **Footer**: nav, back-to-top.

### Planned structure
```
My_Portfolio/
  src/components/  (Hero, About, Skills, Experience, Projects, Credentials, Contact, Nav, Cursor, Background)
  src/data/        (resume.ts: single typed content file)
  src/styles/      (tokens, global)
  public/          (resume.pdf, og-image, favicon, optimized photo)
  tests/           (Playwright POM specs)
  .github/workflows/ (ci.yml)
```

## Implementation checklist

### Phase 0 — Inputs and decisions (blocking, before any code)
- [ ] Get answers to the open questions below.
- [ ] Confirm the stack and visual direction (or adjust).
- **Exit check:** open questions answered and plan revision approved.

### Phase 1 — Scaffold and design system
- [ ] Initialize Vite + React + TS in `My_Portfolio/`; add Tailwind, Framer Motion, GSAP, Lenis, lucide-react.
- [ ] Define design tokens in `src/styles/` (colors, gradients, typography, spacing), the dark/light theme and the font pair (for example Inter + JetBrains Mono).
- [ ] Create `src/data/resume.ts` with all resume content typed.
- [ ] Optimize `Photo.jpg` to WebP and place it in `public/`.
- **Exit check:** `npm run dev` shows a themed empty shell; `npm run build` passes.

### Phase 2 — Core sections (static, responsive)
- [ ] Build Nav (sticky, scroll-spy, mobile menu), Hero, About, Skills, Experience, Projects, Credentials, Contact and Footer from `resume.ts`.
- [ ] Verify layouts at 360, 768, 1280 and 1920 px.
- **Exit check:** all sections render real resume content without layout breaks.

### Phase 3 — Animation and advanced UI
- [ ] Hero terminal typing and test-run animation; background (particles or gradient mesh) with a CSS fallback.
- [ ] Scroll reveals, staggered cards, animated counters, tilt cards, magnetic buttons, cursor glow.
- [ ] Experience timeline with scroll-drawn line; ShopEase CI pipeline animation (GSAP ScrollTrigger).
- [ ] Page-load intro, theme-toggle transition, and reduced-motion fallbacks.
- **Exit check:** 60fps feel on a mid-range laptop, no jank on scroll, reduced-motion mode disables heavy effects.

### Phase 4 — Content, SEO and polish
- [ ] Resume PDF download, social links, Open Graph and Twitter images, meta tags, favicon, sitemap and JSON-LD (Person).
- [ ] Contact form wired to Formspree or Netlify Forms, with validation and success/error states.
- **Exit check:** form submission is received; link preview renders correctly.

### Phase 5 — Quality (using your own QA skills)
- [ ] Playwright POM tests (`tests/`): navigation, section visibility, form validation, theme toggle, responsive menu, across Chromium/Firefox/WebKit.
- [ ] Accessibility with axe-core; check keyboard nav, focus states and contrast.
- [ ] Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- [ ] GitHub Actions workflow: lint, build, Playwright, Allure report to GitHub Pages. This is itself a portfolio talking point.
- **Exit check:** CI green; budgets met.

### Phase 6 — Deploy and resume update
- [ ] Deploy to Netlify (custom subdomain optional); connect the GitHub repo for auto-deploys.
- [ ] Update the resume portfolio link and the LinkedIn and GitHub profile README.
- **Exit check:** live URL passes the smoke test on mobile and desktop.

## Verification
Planned:
- `npm run build` and `npm run preview` succeed.
- `npx playwright test` passes on 3 browsers.
- Lighthouse and axe results meet the targets above.
- Manual check: iOS Safari and Android Chrome.

## Open questions (please answer before I start building)
1. **Existing site:** `kishore-qa-portfolio.netlify.app` is on your resume. Should this new build replace it (same Netlify site) or be a new one?
2. **Resume PDF:** please share the PDF version for the download button. I only have the text version.
3. **Links:** ShopEase repo, live Allure report, and the certification links. The resume shows "Link" without URLs.
4. **Photo:** confirm that `Photo.jpg` is the one to use, and whether you want it cropped or styled (circle, blob).
5. **Contact:** can I publish your email and phone (9345926753) on a public site? A form-only option is available for privacy.
6. **Date check:** "Postman Essential Training (Aug 2026)" looks like a future date. Is that right?
7. **Look and feel:** any preferred colors or reference sites? Dark neon "command center" is my default.
8. **Extras:** want a blog, a testimonials section, or a downloadable test-strategy sample? None are included by default.
9. **Domain:** do you have a custom domain, or is the free Netlify subdomain fine?
10. **Tooling preference:** are you fine with React + Vite (proposed), or do you prefer plain HTML/CSS/JS or Next.js?
