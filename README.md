# BusinessOS — Phase 0 Product Foundation

**Product:** BusinessOS  
**Phase:** 0 — Product Architecture, Requirements & Governance  
**Baseline date:** 20 December 2026  
**Current status:** Planning baseline and decision register updated; closeout verification remains in progress.

BusinessOS is an integrated business operating system and digital business platform. India is the initial market, with Hindi and English as primary languages. The founder-operated digital-services business and customer-operated workspaces are separate operating contexts with separate permissions and data boundaries.

### Database deep-dive (Phase 0 planning)
- `BUSINESSOS_TABLE_LEVEL_CROSSWALK.md`
- `BUSINESSOS_TABLE_LEVEL_RLS_DESIGN.md`
- `BUSINESSOS_ROLE_PERMISSION_ASSIGNMENT_BASELINE.md`
- `BUSINESSOS_PHASE0_DATABASE_AUTHORIZATION_DEEP_AUDIT.md`

## Approved technology baseline

- Frontend: React + TypeScript + Vite
- Backend: Supabase
- Database: PostgreSQL
- Initial static frontend hosting: GitHub Pages
- Architecture: Modular Monolith

GitHub Pages serves the static frontend only; it is not the backend or database host. Provider capabilities, deployment behavior and costs must be verified before implementation.

## Phase 0 documents

### Product and delivery
- `PRODUCT_ARCHITECTURE.md`
- `REQUIREMENTS_VAULT.md`
- `DESIGN_MOTION_SYSTEM.md`
- `DELIVERY_DEPLOYMENT_STRATEGY.md`
- `IMPLEMENTATION_ROADMAP.md`

### Security and data
- `DATA_SECURITY_ARCHITECTURE.md`
- `BUSINESSOS_DATABASE_BLUEPRINT.md`
- `BUSINESSOS_PERMISSION_MATRIX.md`
- `BUSINESSOS_DATABASE_ERD.md`
- `BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md`
- `BUSINESSOS_RLS_POLICY_MATRIX.md`
- `BUSINESSOS_ERD_SCHEMA_CROSSWALK.md`
- `BUSINESSOS_DATA_LIFECYCLE_AND_MIGRATION_PLAN.md`

### Governance and closeout
- `PHASE0_DECISION_REGISTER.md`
- `PHASE0_DECISION_REGISTER_UPDATE.md`
- `PHASE0_CLOSEOUT_CHECKLIST.md`
- `PHASE0_OPEN_VERIFICATION_REGISTER.md`
- `PHASE0_AUDIT_FINDINGS.md`
- `BUSINESSOS_PHASE0_DOCUMENT_ALIGNMENT_AUDIT.md`

## Non-negotiable rules

1. Product name remains exactly **BusinessOS**.
2. Absolutely no sidebar on desktop or mobile.
3. Founder business and customer workspaces remain separate.
4. Enforce role permissions and tenant isolation server-side and in database policies.
5. Free/open-source-first. No paid services, APIs, subscriptions or spending without explicit approval.
6. No fake functionality, metrics, testimonials, prices, achievements or success claims.
7. The Experience Center target of 25,000+ curated combinations is a future target, not a current achievement.
8. Preserve working functionality if an existing application codebase is later supplied.
9. Root-only delivery packaging remains required; do not silently weaken security or platform requirements to satisfy it.

## Truthfulness and implementation status

These documents are planning artifacts. They do not mean an application, authentication, database, RLS policies, backups, payments, AI, notifications, uploads or deployment have been implemented or tested. Feature statuses must follow the Requirements Vault and require evidence.

## Phase 0 exit gate

Phase 0 is not closed until the closeout checklist is reviewed, contradictory document headers/statuses are reconciled, requirements and dependencies are reviewed, and open verification items are recorded. Phase 1 requires a separate explicit Owner go-ahead.
