# BusinessOS — Phase 0 Decision Register

**Version:** 2.0  
**Date:** 20 December 2026  
**Product:** BusinessOS  
**Status:** Planning baseline; Phase 0 closeout verification in progress.

This register is the current canonical decision record. Approvals below are planning decisions only. They do not prove implementation, authorize Phase 1, permit spending, select paid providers, or create legal/service-level commitments.

## Decision log

| ID | Decision | Status | Approved baseline / boundary |
|---|---|---|---|
| DEC-001 | Product identity | APPROVED | Official product name is exactly BusinessOS; independent brand. |
| DEC-002 | Navigation | APPROVED | Absolutely no sidebar on desktop or mobile. Use horizontal/contextual desktop navigation and responsive top/adaptive bottom mobile navigation. |
| DEC-003 | Architecture style | APPROVED | Modular Monolith initially; avoid premature microservices. |
| DEC-004 | Frontend stack | APPROVED | React + TypeScript + Vite. |
| DEC-005 | Backend and database | APPROVED | Supabase + PostgreSQL. Provider limits and secure configuration must be verified before implementation. |
| DEC-006 | Initial hosting | APPROVED | GitHub Pages for static frontend only. It is not the backend or database host. |
| DEC-007 | Repository delivery | APPROVED | Delivered source/config/docs/SQL files and ZIP contents must be directly at repository/archive root; no nested delivery folders. Platform-required deployment layouts must be handled explicitly, not silently. |
| DEC-008 | Initial languages | APPROVED | Hindi and English. |
| DEC-009 | Tenant and membership model | APPROVED | One account may belong to multiple customer workspaces through separate memberships and workspace-scoped roles. Membership in one workspace grants no access to another. |
| DEC-010 | Invitations and account recovery | APPROVED | Workspace-scoped invitations with pending/expiry/revocation controls; secure registered-email recovery; no admin access to passwords; membership removal revokes workspace access. |
| DEC-011 | Data retention and deletion | APPROVED | Proposed lifecycle and recovery approach is a planning baseline subject to applicable law and verified provider backup-retention behavior. Exact retention periods remain subject to review. |
| DEC-012 | Backup and disaster recovery | APPROVED | Plan regular backups, restore testing, documented recovery and restricted/encrypted backup access. Actual provider capabilities and plan limits must be verified. |
| DEC-013 | Data export and portability | APPROVED | Authorized, tenant-scoped workspace export; suitable formats such as CSV/JSON; export events audited. Exact scope and formats are implementation details. |
| DEC-014 | Security incident response | APPROVED | Identify/report incidents, secure affected accounts/sessions, revoke compromised access when needed, preserve audit evidence, notify affected users as appropriate, and review recovery/prevention. |
| DEC-015 | Monitoring and audit | APPROVED | Monitor service health/errors and suspicious activity; audit important administrative and security events; restrict log access and define retention before implementation. |
| DEC-016 | Accessibility and localization | APPROVED | Design for accessible keyboard/touch use, readable contrast, semantic structure and assistive technology; support Hindi and English. Validate during testing. |
| DEC-017 | Configuration and secrets | APPROVED | Separate environments; keep secrets out of source control and browser bundles; use least privilege and rotation/revocation. Never expose Supabase service-role credentials in frontend code. |
| DEC-018 | Quality and verification gates | APPROVED | Require documented functional, security, tenant-isolation, responsive, accessibility and regression tests before advancing feature status. |
| DEC-019 | Deployment, rollback and release control | APPROVED | Controlled deployments, pre-release checks, versioned changes and documented rollback/recovery. GitHub Pages hosts only static frontend. |
| DEC-020 | Third-party integration governance | APPROVED | Document purpose, data scope, permissions, security, cost/terms and fallback for each integration. No paid integration or external data sharing without explicit approval. |
| DEC-021 | Payment provider selection | DEFERRED | No payment provider selected. Decide during an explicitly approved billing phase after security, fees, eligibility, compliance and integration requirements are reviewed. |

## Non-negotiable product boundaries

- Keep the founder-operated digital-services business separate from customer-operated workspaces.
- Owner, Super Admin, Admin, Manager, Sales Staff, Project Manager, Developer, Designer, Support Staff, Finance Staff and Customer permissions must remain distinct and scope-limited.
- Enforce authorization server-side and through database policies; frontend visibility is not authorization.
- Tenant isolation and cross-tenant denial are mandatory.
- Free/open-source-first; no paid API, subscription, provider plan or infrastructure spending without explicit approval.
- No fabricated customers, testimonials, prices, metrics, achievements or demo counts.
- The Experience Center target of 25,000+ curated combinations is future-only, not a current achievement.
- Never claim authentication, payments, database actions, AI, notifications, uploads, backups, RLS or deployment are functional/tested without evidence.
- Preserve existing working functionality if an application codebase is introduced.

## Open verification items — not silently approved as facts

1. Verify Supabase plan-specific backup, restore, logging, storage and retention capabilities.
2. Define RPO/RTO only after realistic provider capabilities and cost are known.
3. Review applicable privacy, consumer, tax, accounting and other legal requirements before launch.
4. Select storage, email/SMS, payment, AI, analytics and other providers only in the relevant phase and after explicit approval where paid or data-sharing implications exist.
5. Verify the GitHub Pages build/deployment workflow, Vite base path, route refresh behavior and actual deployment status.
6. Resolve physical database design details, including the founder-business scope model, composite tenant constraints, indexes and migration implementation.
7. Implement and test actual RLS policies and negative cross-tenant/role-escalation tests before handling real customer data.

## Status vocabulary

Use only: Planned, Designed, In Development, Functional, Tested, Approved, Released, Deprecated. An approved planning decision does not make a software feature Functional, Tested or Released.

## Approval boundary

The Owner's delegated approval covers reasonable, non-conflicting Phase 0 planning baselines through DEC-020. It does **not** authorize Phase 1 implementation, paid services, spending, legal commitments, production data use, or changes to explicit non-negotiable requirements. Phase 1 requires a separate explicit go-ahead after Phase 0 closeout verification.
