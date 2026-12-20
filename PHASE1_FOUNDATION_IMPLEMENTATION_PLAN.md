# BusinessOS — Phase 1 Foundation Implementation Plan

**Date:** 20 December 2026  
**Status:** In Development  
**Branch:** `phase1-foundation-mainline`  
**Parent baseline:** `main` (Phase 0 documentation PR #1 merged)

## 1. Scope started

- Root-level React + TypeScript + Vite application setup.
- Original light-first visual foundation with restrained blue accents.
- Public BusinessOS landing page.
- Desktop horizontal navigation; responsive mobile bottom navigation.
- No sidebar at any breakpoint.
- English/Hindi language toggle for the public landing experience.
- Founder-business and customer-workspace distinction.
- Keyboard skip link, visible focus states and reduced-motion handling.
- Truthful development-stage notice; no invented customers, prices, testimonials or performance claims.

## 2. Root-level source map

The root-only delivery constraint is preserved; source files are intentionally placed at repository root rather than a nested `src/` directory.

| File | Responsibility |
|---|---|
| `package.json` | Dependencies and dev/build/typecheck scripts |
| `index.html` | Browser entry document and metadata |
| `main.tsx` | React bootstrap |
| `App.tsx` | Bilingual public landing page and navigation |
| `styles.css` | Design tokens, responsive layout, accessibility and reduced motion |
| `vite.config.ts` | Vite + React configuration |
| `tsconfig.json` | Strict TypeScript compiler settings |
| `.gitignore` | Local dependencies, build output and environment files |
| `verify-foundation.mjs` | Dependency-free source checks for translation parity, anchors, IDs, accessibility hooks and metadata |
| `netlify.toml` | Netlify Free static build target, publish directory and baseline security headers |

## 3. Local verification commands

After Node.js and npm are available in the development environment:

```bash
node verify-foundation.mjs
npm install
npm run typecheck
npm run build
npm run dev
```

A successful GitHub file commit is not a successful application build. Build and browser tests remain **Not yet run** until the project is installed and executed in a real Node environment. In the available runtime, GitHub and npm registry DNS resolution failed (`Could not resolve host: github.com`; npm `EAI_AGAIN`), so dependency installation cannot currently complete.

## 4. Source review update

An independent source-level reproduction of the committed verifier's checks was run against the current GitHub branch files: 19/19 checks passed. This is not a substitute for executing the committed script locally, installing packages, running TypeScript/Vite, or testing a real browser/device.

## 5. Explicit non-functional items

No authentication, database connection, Supabase client, API, customer form submission, payment, AI provider, file upload, analytics, notification, live pricing or deployment is implemented. Public-site links are section anchors, not simulated product workflows.

External font requests were removed; the page uses system font fallbacks. The language toggle updates page language and document title, and the remaining public navigation/illustration labels are localized. Page metadata and a data-URI SVG favicon are included. No secret or environment variable is required for this static foundation.

## 6. Phase 1 acceptance checklist

- [x] Root-level Vite/React/TypeScript foundation files committed.
- [x] Public landing page source committed.
- [x] No-sidebar navigation structure authored.
- [x] English/Hindi public copy and language toggle authored.
- [x] Responsive layout and mobile bottom navigation authored.
- [x] Skip link, focus styling and reduced-motion CSS authored.
- [x] External Google Fonts dependency removed; system font stack retained.
- [x] Remaining key public navigation and footer labels localized in Hindi/English.
- [x] Illustration labels, navigation landmarks and workspace labels localized for Hindi/English.
- [x] Page metadata, social preview metadata and lightweight SVG favicon added.
- [x] Dependency-free source verification script and `verify:source` npm command added.
- [x] Netlify Free selected as static frontend target; root-level build and security-header config added.
- [ ] npm dependency installation completed.
- [ ] TypeScript check passed.
- [ ] Production build passed.
- [ ] Browser refresh, keyboard and responsive viewport tests passed.
- [ ] Android device/browser verification passed.
- [x] Static frontend hosting target selected: Netlify Free; official docs reviewed for commercial use and hard monthly credit cap.
- [ ] Account eligibility and any required adult/guardian account ownership confirmed; Git connection authorized.
- [ ] Preview/production deployment and direct-refresh behavior verified after build and provider approval.

## 7. Next implementation sequence

1. Run `node verify-foundation.mjs` first; then run install, typecheck and build in a network-enabled Node environment.
2. Fix any compiler/build issues and record evidence.
3. Test Android-sized, tablet and desktop layouts; verify no horizontal overflow and no sidebar.
4. Refine design tokens and reusable root-level components without introducing nested directories.
5. Complete public-page content and legal placeholders only after verified facts and review.
6. Keep identity/database work blocked until the relevant Phase 0 carry-forward security and provider gates are reviewed.
