# Hosting decision update — 20 December 2026

The earlier GitHub-only hosting constraint below is retained as decision history, but it was superseded by the owner's later explicit approval of **GitHub as source control + Cloudflare Workers as application host + Supabase as planned backend**. Netlify remains excluded. GitHub Pages remains excluded for the commercial SaaS use case. Current implementation and release gates are tracked in `DEPLOYMENT_GUIDE.md`.

---

# BusinessOS — GitHub-Only Deployment Constraint

**Recorded:** 20 December 2026  
**Repository:** `gkbusiness/F2`  
**Requested delivery constraint:** Keep the source repository and deployment workflow GitHub-only; do not use Netlify.

## Decision and policy boundary

GitHub remains the canonical source-control repository for BusinessOS. However, GitHub Pages is not an acceptable production host for this product as currently scoped. GitHub's published terms state that Pages is not intended or allowed as free web hosting for an online business or a website primarily directed at providing commercial SaaS. BusinessOS is explicitly intended to become a commercial business-management SaaS, so publishing the product application through Pages would create a policy conflict.

Official policy: https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages

Therefore:
- Do not enable or deploy BusinessOS production SaaS through GitHub Pages.
- Do not publish a non-functional or misleading static copy and describe it as the live BusinessOS platform.
- Do not silently reconnect Netlify or another external host after the owner's GitHub-only instruction.
- Keep all source code, product documentation, issue tracking and review in `gkbusiness/F2`.
- Keep production deployment blocked until a compliant hosting arrangement is explicitly selected. This may require revising the GitHub-only hosting constraint; no paid service or spending is approved by this note.

## Technical boundary

GitHub is the source repository and collaboration platform. GitHub Pages is static hosting; it does not provide the required private application server, PostgreSQL database, tenant isolation, authentication, server-side role enforcement, payment processing, or secure secret storage for the complete BusinessOS SaaS.

The current Phase 1 branch is a React + TypeScript + Vite public-site foundation. It has not passed a production dependency install, TypeScript check, Vite build, browser test, Android test, or deployment verification. PR #3 remains unmerged.

## Release gates still open

1. Complete and verify the frontend build in a network-enabled Node environment.
2. Complete the actual application modules and server-side integrations; do not represent UI concepts as working features.
3. Implement and independently test Supabase schema, row-level security, tenant isolation, authentication, and role permissions before handling real customer data.
4. Select a hosting/deployment route compatible with both the product's commercial SaaS purpose and the owner's then-current instructions.
5. Verify production behavior, security, privacy, backup/restore, monitoring, and rollback before any release.

## Status

- GitHub source repository: active.
- Netlify: not to be used under the current instruction.
- GitHub Pages production hosting: blocked by published policy compatibility for the intended commercial SaaS.
- Production URL: not available / not verified.
- Full BusinessOS: not implemented or production-ready.
