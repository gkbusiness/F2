# BusinessOS — Product Repository

**Product:** BusinessOS  
**Current phase:** Phase 1 — Foundation  
**Baseline date:** 20 December 2026  
**Current status:** Phase 0 planning baseline closed with carry-forward gates; Phase 1 foundation is In Development.

BusinessOS is an integrated business operating system and digital business platform. India is the initial market, with Hindi and English as primary languages. The founder-operated digital-services business and customer-operated workspaces are separate operating contexts with separate permissions and data boundaries.

## Current status and quick links
- [Phase 0 final closeout decision](PHASE0_FINAL_CLOSEOUT_DECISION.md)
- [Phase 1 foundation implementation plan](PHASE1_FOUNDATION_IMPLEMENTATION_PLAN.md)
- [Phase 1 foundation verification report](PHASE1_FOUNDATION_VERIFICATION_REPORT.md)
- [Phase 1 source: App.tsx](App.tsx)
- [Phase 1 styles: styles.css](styles.css)
- [GitHub-only deployment constraint and Pages policy boundary](GITHUB_ONLY_DEPLOYMENT_CONSTRAINT.md)
- [Deployment readiness and release gates](DEPLOYMENT_GUIDE.md)

## Open the website preview

The current Phase 1 public-site source can be opened in a browser-based development preview through StackBlitz. This imports the `phase1-foundation-mainline` branch and starts the Vite `dev` script; it is a temporary preview environment, not a production deployment or permanent public website.

- [Open BusinessOS browser preview](https://stackblitz.com/github/gkbusiness/F2/tree/phase1-foundation-mainline?startScript=dev)

StackBlitz may need time to import the public repository and install npm dependencies. Runtime success has not yet been independently verified.

## Current readiness
- [Master Phase 0 readiness report](BUSINESSOS_PHASE0_MASTER_READINESS_REPORT.md)
- [Root repository inventory](BUSINESSOS_PHASE0_ROOT_INVENTORY.md)
- [Requirements traceability matrix](BUSINESSOS_REQUIREMENTS_TRACEABILITY_MATRIX.md)
- [Provider and hosting compatibility review](BUSINESSOS_PROVIDER_AND_HOSTING_COMPATIBILITY_REVIEW.md)
- [Open verification register](PHASE0_OPEN_VERIFICATION_REGISTER.md)
- [Phase 0 closeout checklist](PHASE0_CLOSEOUT_CHECKLIST.md)

## Approved technology baseline
- Frontend: React + TypeScript + Vite
- Backend: Supabase
- Database: PostgreSQL
- Architecture: Modular Monolith

**Hosting decision:** GitHub Pages is not suitable for the intended commercial SaaS frontend under its published free-hosting policy. Netlify Free is selected as the target for the Phase 1 static public frontend only; the plan permits commercial use but has a 300-credit monthly hard cap and may pause projects at the limit. `netlify.toml` contains the Vite build/output and baseline security headers. No Netlify account is connected and no deployment has occurred. Account eligibility and any required adult/guardian account ownership must be confirmed before connection. Keep paid upgrades disabled. Supabase remains the planned backend.

## Phase 1 foundation files
- `package.json`, `index.html`, `main.tsx`, `App.tsx`, `styles.css`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, `verify-foundation.mjs`, `netlify.toml`.
- Root-only source layout is intentional; do not create a nested `src/` folder without an explicit requirements change.
- Source-only checks (no package install needed): `node verify-foundation.mjs` or `npm run verify:source`.
- Local setup: `npm install`, then `npm run typecheck`, `npm run build`, `npm run dev`.
- Build and browser tests are not yet evidenced. No backend, authentication, live forms or production deployment is included.

## Product and delivery
- [Product architecture](PRODUCT_ARCHITECTURE.md)
- [Requirements Vault](REQUIREMENTS_VAULT.md)
- [Design and motion system](DESIGN_MOTION_SYSTEM.md)
- [Root-only delivery and deployment strategy](DELIVERY_DEPLOYMENT_STRATEGY.md)
- [Implementation roadmap](IMPLEMENTATION_ROADMAP.md)

## Security and data
- [Data security architecture](DATA_SECURITY_ARCHITECTURE.md)
- [Database blueprint](BUSINESSOS_DATABASE_BLUEPRINT.md)
- [Logical ERD](BUSINESSOS_DATABASE_ERD.md)
- [49-table schema dictionary](BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md)
- [Atomic permission catalogue](BUSINESSOS_PERMISSION_MATRIX.md)
- [Actor-level RLS policy matrix](BUSINESSOS_RLS_POLICY_MATRIX.md)
- [Grouped ERD/schema crosswalk](BUSINESSOS_ERD_SCHEMA_CROSSWALK.md)
- [49-table crosswalk](BUSINESSOS_TABLE_LEVEL_CROSSWALK.md)
- [Table-level RLS design baseline](BUSINESSOS_TABLE_LEVEL_RLS_DESIGN.md)
- [13-role permission-family baseline](BUSINESSOS_ROLE_PERMISSION_ASSIGNMENT_BASELINE.md)
- [Role × atomic permission assignment matrix](BUSINESSOS_ROLE_ATOMIC_PERMISSION_MATRIX.md)
- [Physical schema strategy and constraints](BUSINESSOS_PHYSICAL_SCHEMA_DECISION.md)
- [Database and authorization deep audit](BUSINESSOS_PHASE0_DATABASE_AUTHORIZATION_DEEP_AUDIT.md)
- [Data lifecycle, backup and migration plan](BUSINESSOS_DATA_LIFECYCLE_AND_MIGRATION_PLAN.md)

## Governance and decision history
- [Decision Register DEC-001–DEC-024](PHASE0_DECISION_REGISTER.md)
- [Decision Register update](PHASE0_DECISION_REGISTER_UPDATE.md)
- [Document alignment audit](BUSINESSOS_PHASE0_DOCUMENT_ALIGNMENT_AUDIT.md)
- [Historical audit findings](PHASE0_AUDIT_FINDINGS.md)
- [Historical database consistency audit](BUSINESSOS_DATABASE_CONSISTENCY_AUDIT.md)
- [Historical correction addendum](BUSINESSOS_DATABASE_DESIGN_CORRECTION_ADDENDUM.md)
- [Historical correction specification v3](BUSINESSOS_DATABASE_DOCUMENT_CORRECTIONS_v3.md)

## Non-negotiable rules
1. Product name remains exactly **BusinessOS**.
2. Absolutely no sidebar on desktop or mobile.
3. Founder business and customer workspaces remain separate.
4. Enforce role permissions and tenant isolation server-side and in database policies.
5. Free/open-source-first. No paid services, APIs, subscriptions or spending without explicit approval.
6. No fake functionality, metrics, testimonials, prices, achievements or success claims.
7. Experience Center target of 25,000+ curated combinations is a future target, not a current achievement.
8. Preserve working functionality if an existing application codebase is later supplied.
9. Root-only delivery packaging remains required; do not silently weaken security or platform requirements to satisfy it.

## Truthfulness and implementation status
These documents are planning artifacts. They do not mean an application, authentication, database, RLS policies, backups, payments, AI, notifications, uploads or deployment have been implemented or tested. Feature statuses must follow the Requirements Vault and require evidence.

## Phase 0 closeout and Phase 1 authorization
Phase 0 is CLOSED for the planning/documentation baseline by Owner instruction; the carry-forward technical, provider, legal and implementation gates listed in the closeout decision remain active. Phase 1 is authorized and In Development. This does not declare production readiness or authorize paid services, production deployment, live customer data, production SQL/RLS, authentication or payment processing.
