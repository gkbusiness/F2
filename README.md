# BusinessOS — Clean Foundation / Phase 0

**Product:** BusinessOS  
**Phase:** 0 — Product Architecture and Requirements Vault  
**Baseline date:** 20 December 2026  
**Status:** Phase 0 planning and review in progress. The proposed technology stack has been approved; the full Phase 0 baseline is not yet approved. No application code or production integrations are claimed as implemented.

## Purpose

BusinessOS is an integrated business operating system and digital business platform. The initial market is India, with Hindi and English as primary languages. The product is intended to support two separate operating contexts:

1. The founder-operated digital-services business.
2. Separate customer-operated business workspaces, with permission-controlled staff access.

These contexts must remain logically and securely separated.

## Phase 0 documents

### Product architecture and governance

- [`PRODUCT_ARCHITECTURE.md`](PRODUCT_ARCHITECTURE.md) — product boundaries, modules, and architecture.
- [`REQUIREMENTS_VAULT.md`](REQUIREMENTS_VAULT.md) — traceable feature inventory and status rules.
- [`PHASE0_DECISION_REGISTER.md`](PHASE0_DECISION_REGISTER.md) — decisions, approvals, and open items.
- [`IMPLEMENTATION_ROADMAP.md`](IMPLEMENTATION_ROADMAP.md) — phased plan and acceptance gates.

### Database, permissions, and security

- [`DATA_SECURITY_ARCHITECTURE.md`](DATA_SECURITY_ARCHITECTURE.md) — initial relational model and security principles.
- [`BUSINESSOS_DATABASE_BLUEPRINT.md`](BUSINESSOS_DATABASE_BLUEPRINT.md) — logical database entities and design notes.
- [`BUSINESSOS_DATABASE_ERD.md`](BUSINESSOS_DATABASE_ERD.md) — logical entity relationship diagrams.
- [`BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md`](BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md) — logical table and field inventory.
- [`BUSINESSOS_PERMISSION_MATRIX.md`](BUSINESSOS_PERMISSION_MATRIX.md) — roles, permission keys, and scope boundaries.
- [`BUSINESSOS_RLS_POLICY_MATRIX.md`](BUSINESSOS_RLS_POLICY_MATRIX.md) — intended row-level security behavior and negative tests.
- [`BUSINESSOS_DATA_LIFECYCLE_AND_MIGRATION_PLAN.md`](BUSINESSOS_DATA_LIFECYCLE_AND_MIGRATION_PLAN.md) — retention, backup, recovery, and migration planning.

### Design and delivery

- [`DESIGN_MOTION_SYSTEM.md`](DESIGN_MOTION_SYSTEM.md) — original design system and centralized motion standards.
- [`DELIVERY_DEPLOYMENT_STRATEGY.md`](DELIVERY_DEPLOYMENT_STRATEGY.md) — root-only repository and deployment plan.

## Approved technology decision

The following technology decision was approved by the Owner on 20 December 2026:

- **Frontend:** React + TypeScript + Vite
- **Backend:** Supabase
- **Database:** PostgreSQL
- **Initial static frontend hosting:** GitHub Pages
- **Architecture style:** Modular Monolith

This approval applies to the technology choice only. It does not approve the complete Phase 0 architecture or authorize Phase 1 implementation. Provider limits, backend deployment, storage, security policies, and costs must still be validated before implementation.

## Important truthfulness rule

This repository currently contains planning documents. It is not a functioning BusinessOS application. Authentication, database operations, payments, AI, notifications, file uploads, analytics, and production integrations are not implemented or tested by these documents. GitHub Pages serves the static documentation site; it does not itself provide the BusinessOS backend.

## Non-negotiable product rules

1. Official product name is exactly **BusinessOS**.
2. No sidebar anywhere: no desktop sidebar, mobile drawer sidebar, hidden sidebar, or collapsible sidebar.
3. Desktop navigation uses horizontal top navigation and contextual menus. Mobile uses a responsive top area and adaptive bottom navigation where appropriate.
4. No invented customers, testimonials, achievements, prices, performance metrics, or demo counts.
5. No fake payment, login, order, AI, database, upload, notification, or approval success.
6. Customer data must be tenant-isolated and protected by database policies, not just frontend checks.
7. Owner, Super Admin, Admin, customer, and staff experiences must remain distinct and permission-controlled.
8. Free/open-source-first. No paid provider, paid API, or recurring subscription without explicit approval.
9. All delivered repository files must be at repository root. No nested directories in delivery ZIPs.
10. Inspect actual repository contents before modifying an existing repository. Preserve working functionality when an application codebase is introduced.

## Review and approval process

1. Review every Phase 0 document and resolve open decisions.
2. Confirm entity ownership, founder-business separation, tenant model, role boundaries, and RLS policy design.
3. Approve data retention, backup/recovery expectations, storage approach, and deployment constraints.
4. Update the Decision Register and Requirements Vault with evidence and approval status.
5. Begin Phase 1 only after the complete Phase 0 baseline receives explicit Owner approval.

**Current gate:** Technology stack approved; remaining Phase 0 review and Owner approvals are pending.
