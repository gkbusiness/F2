# BusinessOS — Phase 0 Database & Authorization Deep Audit

**Version:** 1.1  
**Date:** 20 December 2026  
**Repository:** `gkbusiness/F2`  
**Branch:** `phase0-documentation-alignment`  
**Mode:** Read-only design audit with supporting planning documents.  
**Status:** Phase 0 remains OPEN.

## Reviewed evidence

- `BUSINESSOS_DATABASE_ERD.md`
- `BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md` — 49 named tables
- `BUSINESSOS_PERMISSION_MATRIX.md`
- `BUSINESSOS_RLS_POLICY_MATRIX.md`
- `BUSINESSOS_ERD_SCHEMA_CROSSWALK.md`
- `PHASE0_DECISION_REGISTER.md` — DEC-001 through DEC-024
- `REQUIREMENTS_VAULT.md`
- `BUSINESSOS_TABLE_LEVEL_CROSSWALK.md`
- `BUSINESSOS_TABLE_LEVEL_RLS_DESIGN.md`
- `BUSINESSOS_PHYSICAL_SCHEMA_DECISION.md`
- `BUSINESSOS_ROLE_ATOMIC_PERMISSION_MATRIX.md`
- `BUSINESSOS_ROLE_PERMISSION_ASSIGNMENT_BASELINE.md`

The source documents remain planning artifacts. No production SQL, deployed RLS, Storage policy, backup or authorization test evidence was found in the inspected branch root.

## Blocking findings

### DB-001 — Scope registry integrity
A constrained `business_scopes` registry proposal exists. It requires exactly-one-owner CHECK constraints, unique owner mapping, composite keys and tenant/scope consistency FKs. It is not executable or specialist-approved DDL.

### DB-002 — File parent integrity
The polymorphic `files_metadata(parent_type,parent_id)` shape cannot by itself provide a normal FK. Typed link tables or a constrained parent registry are proposed. Final parent types, FKs and Storage authorization remain open.

### DB-003 — Integration owner integrity
A constrained platform/business owner model is proposed. Final FK structure, secret storage, rotation, revocation and connection lifecycle remain open.

### DB-004 — Atomic role assignment
A 13-role atomic permission mapping and separate role-assignment baseline now exist. Conditional grants, delegators, scope predicates, approval rules, separation of duties and self-escalation prevention still require final technical/Owner review. Do not seed production grants from a planning matrix.

### DB-005 — RLS implementation and evidence
The table-family RLS design is logical only. No evidence of RLS-enabled tables, SQL policies, helper-function review or positive/negative tests is present. Do not expose tables until every CRUD operation is implemented and verified.

### DB-006 — Financial workflow integrity
Invoice immutability, payment-event idempotency, refund request/approval/provider confirmation, amount ceilings, subscription state transitions and append-only audit rules need detailed state-machine and constraint review. Payment provider selection remains deferred under DEC-021.

### DB-007 — Storage security
Private bucket strategy, object-key format, upload authorization, MIME/size limits, malware handling where appropriate, signed URL expiry, metadata linkage and Storage RLS remain unimplemented/provider-dependent.

### DB-008 — Provider and legal verification
Retention periods, deletion exceptions, privacy/legal obligations, Supabase plan capabilities, backup frequency, restore procedure, RPO/RTO, retention and cost are not verified. Keep them as pre-production gates; do not promise service levels.

## Decision alignment

- DEC-022: founder-business is a distinct logical scope; physical schema requires technical validation.
- DEC-023: predefined tenant roles only; custom roles deferred.
- DEC-024: contacts isolated by workspace/scope by default.
- DEC-021: payment provider selection deferred.
- DEC-011/012/015/017/018/019/020 are planning baselines and require implementation evidence before operational claims.

## Consolidated Phase 0 closeout evidence

- [x] Current branch root inventory: 33 Markdown files verified.
- [x] README links: 32 links checked; no missing filenames in the root listing.
- [x] All 49 schema dictionary tables mapped in the table-level crosswalk to logical owner, authorization family and design gate.
- [x] 13 role contexts documented in the role/atomic permission planning baseline.
- [x] Physical scope, file ownership and integration ownership options documented as proposals.
- [x] Table-family CRUD/RLS design baseline documented.
- [x] Provider/hosting constraints and limitations recorded.
- [~] Detailed child requirements still need decomposition before each module enters development.
- [~] PostgreSQL constraints, atomic grants, financial state machines and storage ownership require specialist/Owner review.
- [~] Supabase project plan/settings, legal/privacy obligations, retention schedule, RPO/RTO and restore evidence remain unavailable.
- [ ] No deployment/rollback rehearsal is possible before implementation and a permitted non-production host exists.
- [ ] Final evidence-pack review and explicit Phase 0 closeout acceptance remain pending.

## Explicit non-claims

No application implementation, production database, authentication, tenant isolation, RLS, file storage, payment processing, backup, monitoring, legal compliance or deployment is claimed as functional or tested. This audit does not authorize Phase 1 coding, paid services or production release.
