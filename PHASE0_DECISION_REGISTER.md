# BusinessOS — Phase 0 Decision Register

**Version:** 3.0  
**Date:** 20 December 2026  
**Status:** Approved planning baseline, except items explicitly marked Deferred or Verification Required.  
**Important:** Approval here is for planning/design only. It is not evidence of implementation, testing, deployment, legal review, or permission to incur costs.

## Status vocabulary
- **Approved:** Accepted as a planning baseline.
- **Deferred:** Intentionally postponed.
- **Verification Required:** Decision depends on evidence that is not yet available.
- **Superseded:** Replaced by a later recorded decision.

## Decision log

| ID | Decision | Approved baseline / status |
|---|---|---|
| DEC-001 | Product name | **BusinessOS** exactly; independent product brand. Approved. |
| DEC-002 | Navigation | No sidebar at any breakpoint, including drawers/collapsible sidebars. Desktop horizontal/contextual navigation; responsive mobile top/adaptive bottom navigation. Approved. |
| DEC-003 | Architecture | Modular Monolith initially; avoid premature microservices. Approved. |
| DEC-004 | Frontend | React + TypeScript + Vite. Approved. |
| DEC-005 | Backend/database | Supabase + PostgreSQL. Approved. |
| DEC-006 | Initial hosting | GitHub Pages for static frontend only; backend/database hosted separately. Approved. |
| DEC-007 | Repository delivery | Delivered source/config/docs/SQL files directly in repository root; ZIP contents also root-level. Approved. |
| DEC-008 | Languages | Hindi and English baseline. Approved. |
| DEC-009 | Tenant membership | One account may belong to multiple customer workspaces; each membership has independent status and role grants. Approved. |
| DEC-010 | Invitations and recovery | Workspace-specific secure invitations and account recovery; pending invitations grant no access; admins never see passwords; membership removal revokes workspace access. Approved. |
| DEC-011 | Retention/deletion | Lifecycle baseline approved; exact retention periods remain TBD pending legal/provider verification. |
| DEC-012 | Backup/disaster recovery | Backup, restore testing, documented recovery and restricted encrypted access are required; actual capabilities/plan limits must be verified before commitments. Approved. |
| DEC-013 | Data export/portability | Authorized tenant-scoped CSV/JSON export with audit record. Approved. |
| DEC-014 | Incident response | Identify/report incidents, secure affected accounts/sessions, revoke compromised access where needed, preserve evidence, notify affected users as appropriate, and review recovery/prevention. Approved. |
| DEC-015 | Monitoring/audit | Monitor health/errors/suspicious activity; audit security/admin events; restrict logs and define retention before implementation. Approved. |
| DEC-016 | Accessibility/localization | Accessible keyboard/touch interaction, readable contrast, semantic structure and assistive technology; Hindi/English. Approved. |
| DEC-017 | Configuration/secrets | Separate environments; keep secrets out of source control/client bundles; least privilege; rotation/revocation; never expose Supabase service-role key in frontend. Approved. |
| DEC-018 | Quality gates | Documented functional, security, tenant-isolation, responsive, accessibility and regression tests before status advancement. Approved. |
| DEC-019 | Deployment/rollback | Controlled deployment, checks, versioning and rollback; GitHub Pages serves static frontend only. Approved. |
| DEC-020 | Third-party integrations | Document purpose, data scope, permissions, security, cost, terms and fallback; no paid integration or external data sharing without explicit approval. Approved. |
| DEC-021 | Payment provider | Deferred; no provider selected until billing phase review. |
| DEC-022 | Founder-business scope | Separate logical `founder_business` scope, distinct from platform-wide records and customer tenants. Physical schema strategy remains a technical design choice. Approved. |
| DEC-023 | Initial tenant roles | Predefined governed tenant roles only; custom tenant role creation deferred. Platform roles remain separate. Approved. |
| DEC-024 | Contact sharing | Contacts isolated by workspace/scope by default; no automatic cross-tenant or founder-to-tenant sharing. Future sharing requires explicit authorization, consent/privacy review, revocation and audit. Approved. |

## Phase 0 constraints
- Free/open-source-first. No paid service, API, subscription, or infrastructure spend without explicit approval.
- No fake functionality, data, metrics, testimonials, achievements, or success claims.
- No implementation status may be claimed without evidence.
- Owner, platform administration, founder-business staff, tenant roles and customer access remain distinct.
- Tenant isolation must be enforced server-side and at database level.
- Preserve existing working features if application code is later supplied.
- Do not create production SQL until the physical scope model and relationship constraints are documented and reviewed.

## Phase 0 exit gate
Phase 0 remains **OPEN** until:
1. Repository inventory and document links are verified.
2. Requirements Vault and module boundaries are reviewed.
3. Corrected ERD, schema dictionary, permission matrix and RLS matrix agree.
4. Founder-business, platform and tenant scope ownership is explicit.
5. Tenant-aware relationship integrity is specified.
6. Backup, retention, privacy and deployment facts are verified or explicitly left as pre-production gates.
7. Owner explicitly approves Phase 1 after reviewing the closeout evidence.

**This register does not claim that Phase 0 is complete or authorize production deployment.**


## Post-register compatibility finding — hosting baseline

The earlier DEC-005 stack record names GitHub Pages as the initial static frontend host. A review of GitHub's current published Pages limits found that Pages is not intended or allowed as free hosting for an online business, e-commerce site or commercial SaaS. BusinessOS's intended commercial SaaS use creates a material policy conflict.

- The approved frontend/backend/database/architecture choices remain unchanged.
- GitHub Pages production hosting is **blocked pending a compliant hosting decision**.
- No alternative host is selected or paid for by this note.
- The Owner must explicitly approve a compliant alternative before production deployment.
- See `BUSINESSOS_PROVIDER_AND_HOSTING_COMPATIBILITY_REVIEW.md`.

This is a newly identified compatibility blocker, not a silent rewrite of DEC-005. The original decision history is preserved.
