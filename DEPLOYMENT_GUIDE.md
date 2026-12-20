# BusinessOS — Deployment Readiness and Release Gates

**Source repository:** `gkbusiness/F2`  
**Current Phase 1 branch:** `phase1-foundation-mainline`  
**Current pull request:** [#3 — Phase 1 Foundation](https://github.com/gkbusiness/F2/pull/3)  
**Current status:** Cloudflare Workers configuration is prepared on the feature branch. No account connection, build verification, or production deployment is confirmed.

## Approved hosting direction

- **Source control:** GitHub repository `gkbusiness/F2`.
- **Application hosting:** Cloudflare Workers with Workers Static Assets, connected to the GitHub repository for automated builds.
- **Application backend / database:** Supabase PostgreSQL and managed authentication, to be configured only after a project is created and security policies are implemented.
- **Netlify:** Do not use.
- **GitHub Pages:** Do not use for production BusinessOS. GitHub's published Pages terms prohibit using Pages as free hosting for an online business or commercial SaaS. See the official [GitHub Pages terms](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages).

This is a GitHub-source architecture, not a claim that GitHub itself provides the commercial application hosting.

## Cloudflare Workers setup prepared in the repository

- `vite.config.ts` includes the Cloudflare Vite plugin.
- `wrangler.jsonc` configures the Worker name, compatibility date, and SPA asset fallback.
- `package.json` includes Cloudflare build tooling and a deploy script.
- `.gitignore` excludes local Wrangler state and local development secrets.

**Cloudflare account connection is still required.** In Cloudflare Workers & Pages, create a Worker from the GitHub repository, authorize the Cloudflare GitHub App for only this repository, and set the production branch to the approved release branch after the release gates pass. Configure the build command as `npm run build` and deploy command as `npx wrangler deploy`. The Worker name in Cloudflare must match `businessos`. Cloudflare's official [Git integration guide](https://developers.cloudflare.com/workers/ci-cd/builds/) describes the repository connection and automatic deployments.

Do not connect the production branch or enable deployment until the build and security gates below pass. The feature branch is for review and preview only.

## Why the site is not yet live

- PR #3 is open and unmerged; its head branch contains the Phase 1 frontend foundation and initial Cloudflare deployment configuration.
- The repository has not yet had a successful dependency installation, TypeScript check, production build, or Workers preview verified.
- Browser, direct-refresh, keyboard, responsive, and Android-device tests have not been verified.
- The owner has not connected/authorized the Cloudflare account and GitHub integration in the dashboard.
- Supabase project, schema, row-level security, authentication, and tenant-isolated data are not implemented.

## Security and product boundary

A deployed static frontend would not complete BusinessOS. The current foundation does not include live authentication, Supabase connection, PostgreSQL schema, tenant-isolated customer data, server-enforced role permissions, payment processing, real notifications, AI inference, uploads, or operational workflows.

Never put Supabase service-role keys, payment secrets, AI provider keys, customer records, or other privileged credentials in frontend files or the public repository. Only explicitly safe publishable configuration may be exposed to browsers, and only after database policies are independently implemented and tested.

## Required release gates

1. Install dependencies from a committed lockfile in a network-enabled Node environment.
2. Run `npm run typecheck` and `npm run build`; resolve all errors.
3. Run a Workers preview and test compiled assets, paths, refresh behavior, keyboard access, reduced motion, and responsive layouts.
4. Test Android browser behavior and accessibility.
5. Implement actual product modules rather than presenting illustrative UI as live functionality.
6. Implement and independently test Supabase schema, row-level security, tenant isolation, authentication, and role permissions before real customer data is used.
7. Connect GitHub to Cloudflare with least-privilege repository access; use a non-production preview until release approval.
8. Verify production routes, error states, security headers, secret handling, monitoring, backup/restore, and rollback.
9. Record evidence and approve a release only after all required gates pass.

## Current truthful status

- GitHub source repository: active.
- Phase 1 public frontend source: committed on feature branch.
- PR #3: open, unmerged.
- Cloudflare Workers deployment configuration: prepared, not yet build-verified.
- Cloudflare account / GitHub integration: not connected or verified.
- Supabase backend: not connected or implemented.
- Dependency installation / TypeScript / production build: not verified.
- Browser and Android testing: not verified.
- Production deployment: not completed.
- Full BusinessOS SaaS: not implemented or production-ready.
