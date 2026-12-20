# BusinessOS — Phase 0 Decision Register Update

**Date:** 20 December 2026  
**Status:** Planning baseline only  
**Product:** BusinessOS

This update records decisions approved under the user's delegated instruction to approve the remaining reasonable Phase 0 planning decisions. It does not authorize Phase 1 implementation, paid services, spending, legal commitments, or changes to previously approved non-negotiable requirements.

## Approved decisions

| ID | Decision | Status | Scope |
|---|---|---|---|
| DEC-012 | Backup & Disaster Recovery | APPROVED — planning only | Regular backups, restore testing, documented recovery, encrypted/restricted backup access. Actual provider capabilities and plan limits must be verified before implementation. |
| DEC-013 | Data Export & Portability | APPROVED — planning only | Authorized workspace data export in suitable formats such as CSV/JSON, tenant-scoped access, audit trail. Exact export scope and formats are implementation details. |
| DEC-014 | Security Incident Response | APPROVED — planning only | Identify/report incidents, secure affected accounts/sessions, revoke compromised access when needed, preserve audit evidence, notify affected users as appropriate, review recovery/prevention. |
| DEC-015 | Monitoring & Audit | APPROVED — planning only | Monitor service health/errors and suspicious activity; audit important Owner/Admin actions and relevant authentication/security events; restrict log access and define retention before implementation. |
| DEC-016 | Accessibility & Localization | APPROVED — planning only | Design for accessible keyboard/touch use, readable contrast, semantic structure and assistive technology; support Hindi and English with a maintainable localization approach. Validate against applicable standards during testing. |
| DEC-017 | Configuration & Secrets Management | APPROVED — planning only | Separate development/test/production configuration; keep secrets out of source control and browser bundles; use least-privilege credentials and rotation/revocation procedures. Never expose Supabase service-role credentials in the frontend. |
| DEC-018 | Quality & Verification Gates | APPROVED — planning only | Require documented functional, security, tenant-isolation, responsive, accessibility and regression tests before a feature advances status. Never mark functionality as tested without evidence. |
| DEC-019 | Deployment, Rollback & Release Control | APPROVED — planning only | Use controlled deployments, pre-release checks, versioned changes and a documented rollback/recovery plan. GitHub Pages hosts only the static frontend; backend services remain separately hosted. |
| DEC-020 | Third-Party Integration Governance | APPROVED — planning only | Integrations must have a documented purpose, data scope, permissions, security review, cost/terms review and fallback plan. No paid integration or external data sharing without explicit approval. |

## Existing approved baseline — reaffirmed

- Product name remains exactly **BusinessOS**.
- Approved stack: React + TypeScript + Vite; Supabase; PostgreSQL; GitHub Pages for initial static frontend hosting; Modular Monolith architecture.
- No sidebar on desktop or mobile.
- Root-only repository delivery requirement remains in force.
- Multi-tenant isolation, workspace-scoped membership and role permissions remain mandatory.
- Hindi and English support remains required.
- Free/open-source-first approach; no paid services without explicit approval.
- Experience Center target of 25,000+ curated combinations is a future target, not a current achievement.
- No fabricated data, metrics, testimonials, prices, or claims.
- Phase 0 approvals are planning decisions, not evidence of implementation.

## Items deliberately not approved as facts

The following require verification or a separate explicit decision before implementation:
- Supabase plan-specific backup, restore, log and retention capabilities.
- Applicable legal/privacy obligations for the actual operating jurisdictions and data categories.
- Final retention periods where legal/provider requirements apply.
- Exact recovery objectives (RPO/RTO), service-level promises and uptime commitments.
- Payment provider, email/SMS provider, AI provider, analytics provider and any paid plan.
- Production hosting topology, domains, DNS and deployment credentials.
- Any spending, subscriptions, contractual commitments or external data-sharing arrangements.

## Status vocabulary

Use only: Planned, Designed, In Development, Functional, Tested, Approved, Released, Deprecated. A planning decision marked APPROVED does not make a software feature Functional, Tested or Released.
