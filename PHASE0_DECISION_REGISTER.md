# BusinessOS — Phase 0 Decision Register

**Version:** 3.0  
**Date:** 20 December 2026  
**Status:** Planning baseline; Phase 0 closeout remains in progress.

Approvals in this register are planning decisions only. They do not prove implementation, authorize Phase 1, permit spending, select paid providers, create legal commitments, or override explicit non-negotiable requirements.

## Decision log

| ID | Decision | Status | Approved baseline / boundary |
|---|---|---|---|
| DEC-001 | Product identity | APPROVED | Official name exactly BusinessOS; independent brand. |
| DEC-002 | Navigation | APPROVED | Absolutely no sidebar on desktop or mobile. Desktop horizontal/contextual navigation; responsive mobile navigation. |
| DEC-003 | Architecture style | APPROVED | Modular Monolith initially; avoid premature microservices. |
| DEC-004 | Frontend stack | APPROVED | React + TypeScript + Vite. |
| DEC-005 | Backend and database | APPROVED | Supabase + PostgreSQL; verify provider limits and security configuration. |
| DEC-006 | Initial hosting | APPROVED | GitHub Pages for static frontend only, not backend/database. |
| DEC-007 | Repository delivery | APPROVED | Delivered files and ZIP contents directly at root; no nested delivery folders. Platform-required layouts must be discussed, not silently introduced. |
| DEC-008 | Initial languages | APPROVED | Hindi and English. |
| DEC-009 | Tenant and membership model | APPROVED | One account may belong to multiple customer workspaces through separate memberships and workspace-scoped roles. No cross-workspace access by default. |
| DEC-010 | Invitations and account recovery | APPROVED | Workspace-scoped invitations, expiry/revocation, secure registered-email recovery, no admin password access, membership removal revokes access. |
| DEC-011 | Data retention and deletion | APPROVED | Lifecycle planning baseline subject to applicable law and verified provider backup-retention behavior; exact periods remain pending. |
| DEC-012 | Backup and disaster recovery | APPROVED | Plan regular backups, restore testing, documented recovery and restricted/encrypted access; verify provider capabilities and plan limits. |
| DEC-013 | Data export and portability | APPROVED | Authorized, tenant-scoped workspace export; suitable formats such as CSV/JSON; export events audited. |
| DEC-014 | Security incident response | APPROVED | Identify/report incidents, secure affected accounts/sessions, revoke compromised access as needed, preserve evidence, notify affected users as appropriate, review recovery/prevention. |
| DEC-015 | Monitoring and audit | APPROVED | Monitor health/errors and suspicious activity; audit important administrative/security events; restrict log access and define retention before implementation. |
| DEC-016 | Accessibility and localization | APPROVED | Accessible keyboard/touch use, readable contrast, semantic structure and assistive technology; Hindi and English support. Validate in tests. |
| DEC-017 | Configuration and secrets | APPROVED | Separate environments; secrets out of source control/browser bundles; least privilege and rotation/revocation; never expose Supabase service-role credentials in frontend. |
| DEC-018 | Quality and verification gates | APPROVED | Documented functional, security, tenant-isolation, responsive, accessibility and regression tests required before feature status advances. |
| DEC-019 | Deployment, rollback and release control | APPROVED | Controlled deployments, pre-release checks, versioned changes and rollback/recovery plan. GitHub Pages hosts static frontend only. |
| DEC-020 | Third-party integration governance | APPROVED | Document purpose, data scope, permissions, security, cost/terms and fallback. No paid integration or external data sharing without explicit approval. |
| DEC-021 | Payment provider selection | DEFERRED | No provider selected. Decide in billing phase after security, fees, eligibility, compliance and integration review. |
| DEC-022 | Founder-business scope | APPROVED | Model founder-operated digital-services business as a distinct `founder_business` scope, separate from platform-wide records and customer tenants. Physical schema strategy remains a later technical design choice. |
| DEC-023 | Initial tenant role model | APPROVED | Initial planning uses predefined, governed tenant roles only. Custom tenant role creation is deferred until permission composition, audit and escalation controls are designed. Platform roles remain separate. |
| DEC-024 | Customer contact sharing | APPROVED | Contacts are isolated by workspace/scope by default. No automatic cross-tenant or founder-to-tenant sharing. Future sharing requires explicit product design, authorization, consent/privacy review and audit. |

## Non-negotiable boundaries

- Keep the founder-operated digital-services business separate from customer-operated workspaces.
- Keep Owner, Super Admin, Admin, Manager, Sales Staff, Project Manager, Developer, Designer, Support Staff, Finance Staff and Customer permissions distinct and scope-limited.
- Enforce authorization server-side and through database policies; frontend visibility is not authorization.
- Tenant isolation and cross-tenant denial are mandatory.
- Free/open-source-first. No paid APIs, subscriptions, provider plans or infrastructure spending without explicit approval.
- No fabricated customers, testimonials, prices, metrics, achievements or demo counts.
- The Experience Center target of 25,000+ curated combinations is future-only.
- Never claim authentication, payments, database actions, AI, notifications, uploads, backups, RLS or deployment are functional/tested without evidence.
- Preserve working functionality if an application codebase is supplied.

## Open verification items

1. Verify Supabase plan-specific backup, restore, logging, storage and retention capabilities.
2. Define RPO/RTO only after realistic capability and cost are known.
3. Review applicable privacy, consumer, tax, accounting and other legal requirements before launch.
4. Select storage, email/SMS, payment, AI, analytics and other providers only in the relevant phase and with explicit approval where required.
5. Verify GitHub Pages workflow, Vite base path, route refresh behavior and deployment status.
6. Finalize physical founder-business data model, composite scope/tenant constraints, indexes and migrations.
7. Implement and test actual RLS and negative cross-tenant/role-escalation cases before real customer data is used.

## Status vocabulary

Use only: Planned, Designed, In Development, Functional, Tested, Approved, Released, Deprecated. Approved planning decisions do not make features Functional, Tested or Released.

## Approval boundary

Delegated Owner approval covers reasonable, non-conflicting Phase 0 planning baselines through DEC-024. It does **not** authorize Phase 1 implementation, paid services, spending, legal commitments, production data use, or changes to non-negotiable requirements. Phase 1 requires a separate explicit Owner go-ahead after Phase 0 closeout.
