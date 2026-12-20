# BusinessOS — Safe Website Deployment Guide

**Current source branch:** `phase1-foundation-mainline`  
**Current pull request:** [#3 — Phase 1 Foundation](https://github.com/gkbusiness/F2/pull/3)  
**Status:** Preview/deployment setup pending. This guide does not claim that a site is deployed.

## Why the website is not yet live

The Phase 1 application is currently on `phase1-foundation-mainline`. Pull request #3 has not been merged into `main`. The repository contains a Netlify build configuration, but no Netlify site is connected and no successful build/deploy has been confirmed.

Do not switch GitHub Pages on for this application. The approved hosting target for the public static frontend is Netlify; Supabase remains the planned backend and is not configured by this frontend deployment.

## Netlify build settings

The repository's root `netlify.toml` already declares:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: `22`

Do not add secrets, Supabase service-role keys, customer records, or payment credentials to frontend files or public repository settings.

## Safe deployment sequence

1. An eligible adult account holder/guardian should review the hosting provider's current age, account, and privacy requirements and manage any account that requires an adult.
2. In Netlify, import the existing Git repository `gkbusiness/F2` and authorize access only to this repository if that option is available.
3. Keep `main` as the production branch. Do not set the unreviewed Phase 1 feature branch as the production branch.
4. Enable pull-request Deploy Previews. Netlify should build PR #3 as a preview from `phase1-foundation-mainline`.
5. Review the Deploy Preview on desktop and Android, including navigation, Hindi/English toggle, keyboard access, and responsive widths.
6. Do not merge PR #3 until dependency installation, TypeScript checking, production build, and browser/device checks have actually passed.
7. After those gates pass and PR #3 is accepted and merged, Netlify can deploy `main` as the production site. Future commits to the linked production branch can trigger automatic deployments.

## Current release blockers

- No Netlify account/site connection is confirmed.
- No successful Netlify build or deploy is confirmed.
- `npm install`, `npm run typecheck`, and `npm run build` have not been executed successfully in this environment.
- Browser and Android device verification remain pending.
- Supabase project configuration, authentication, database schema, tenant isolation/RLS, and storage policies are not implemented by this static-site deployment.

A successful public landing-page deployment is not the same as a completed BusinessOS SaaS product. Keep all backend, security, privacy, billing, and production-readiness gates active until independently verified.
