# BusinessOS — Deployment Readiness and Release Gates

**Source repository:** `gkbusiness/F2`  
**Current Phase 1 branch:** `phase1-foundation-mainline`  
**Current pull request:** [#3 — Phase 1 Foundation](https://github.com/gkbusiness/F2/pull/3)  
**Current status:** Not deployed. No production URL is verified.

## Owner's latest hosting instruction

Keep BusinessOS source code and project work on GitHub. Do not use Netlify.

**Important policy constraint:** GitHub Pages is not intended or allowed as free hosting for an online business or a website primarily directed at providing commercial SaaS. BusinessOS is intended to become a commercial SaaS product, so GitHub Pages must not be used as its production host unless GitHub itself provides a written clarification that the proposed use is permitted.

Official policy: https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages

See [GITHUB_ONLY_DEPLOYMENT_CONSTRAINT.md](GITHUB_ONLY_DEPLOYMENT_CONSTRAINT.md) for the recorded constraint. Do not silently substitute another hosting provider. Production deployment remains blocked until a policy-compatible route is explicitly selected.

## Why the site is not live

- PR #3 is open and unmerged; its head branch contains the Phase 1 frontend foundation.
- The project is React + TypeScript + Vite. The checked-in `index.html` loads `main.tsx`; this source is not directly deployable as a static production site without a successful Vite build.
- No successful `npm install`, `npm run typecheck`, or `npm run build` has been verified.
- Browser, direct-refresh, keyboard, responsive, and Android-device tests have not been verified.
- No production hosting route has been approved and configured.

Do not select the Vite source branch root as a GitHub Pages publishing directory: it is source code, not the compiled production output.

## Security and product boundary

A static frontend deployment cannot complete BusinessOS. The current foundation does not include live authentication, Supabase connection, PostgreSQL schema, tenant-isolated customer data, server-enforced role permissions, payment processing, real notifications, AI inference, uploads, or operational workflows.

Never put Supabase service-role keys, payment secrets, AI provider keys, customer records, or other privileged credentials in frontend files or public repository settings. Public browser configuration may contain only explicitly safe publishable values after database policies are independently implemented and tested.

## Required release gates

1. Install dependencies from a lockfile in a network-enabled Node environment.
2. Run `npm run typecheck` and `npm run build`; resolve all errors.
3. Test compiled assets, paths, refresh behavior, keyboard access, reduced motion, and responsive layouts.
4. Verify Android browser behavior and accessibility.
5. Implement the actual product modules rather than presenting illustrative UI as live functionality.
6. Implement and independently test Supabase schema, row-level security, tenant isolation, authentication, and role permissions before real customer data is used.
7. Select a hosting/deployment route compatible with the product's commercial SaaS purpose and the owner's latest instruction.
8. Verify production routes, error states, security headers, secret handling, monitoring, backup/restore, and rollback.
9. Record evidence and approve a release only after all required gates pass.

## Current truthful status

- GitHub source repository: active.
- Phase 1 public frontend source: committed on feature branch.
- PR #3: open, unmerged.
- Source-level checks: previously reviewed as passing; this is not a build or runtime test.
- Dependency installation / TypeScript / production build: not verified.
- Browser and Android testing: not verified.
- Netlify: not to be used under the latest instruction.
- GitHub Pages production hosting: blocked by published policy compatibility for the intended commercial SaaS.
- Production deployment: not completed.
- Full BusinessOS SaaS: not implemented or production-ready.
