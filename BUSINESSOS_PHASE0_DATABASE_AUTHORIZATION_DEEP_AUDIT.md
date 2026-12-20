# BusinessOS — Phase 0 Database & Authorization Deep Audit

**Version:** 1.0  
**Date:** 20 December 2026  
**Repository:** `gkbusiness/F2`  
**Branch:** `phase0-documentation-alignment`  
**Mode:** Read-only design audit; supporting planning documents added separately.  
**Status:** Phase 0 remains OPEN.

## Reviewed evidence

- `BUSINESSOS_DATABASE_ERD.md` v1.0
- `BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md` v1.0 — 49 named tables
- `BUSINESSOS_PERMISSION_MATRIX.md`
- `BUSINESSOS_RLS_POLICY_MATRIX.md`
- `BUSINESSOS_ERD_SCHEMA_CROSSWALK.md`
- `PHASE0_DECISION_REGISTER.md` v3.0
- `REQUIREMENTS_VAULT.md` v2.1

The source documents consistently state that they are planning artifacts. No production SQL, deployed RLS, storage policy, backup or authorization test evidence was found in the reviewed materials.

## Blocking findings

### DB-001 — Scope registry integrity
The recommended `business_scopes` registry needs concrete PostgreSQL DDL: exactly-one-owner CHECK, unique owner mapping, composite keys and tenant/scope consistency FKs. A free-form scope ID is insufficient.

### DB-002 — File parent integrity
`files_metadata(parent_type,parent_id)` is polymorphic and cannot by itself provide a normal FK. Introduce a typed parent registry or explicit typed relationship tables before uploads are implemented. Storage object policies must derive ownership from validated metadata.

### DB-003 — Integration owner integrity
`integration_connections` can be platform- or business-owned. The ERD itself flags that this must not be an unvalidated polymorphic owner ID. Decide separate owner columns with constraints or separate platform/business connection tables.

### DB-004 — Atomic role assignment
The permission catalogue contains atomic keys, but role-to-key assignment is not yet a complete executable matrix. Produce a role × permission × scope × approval × separation-of-duties mapping and prevent self-escalation.

### DB-005 — RLS implementation and evidence
The RLS matrix is a logical design only. No evidence of RLS-enabled tables, SQL policies, helper-function review or positive/negative tests is present. Do not expose tables until each CRUD operation is independently implemented and verified.

### DB-006 — Financial workflow integrity
Clarify invoice immutability after issue, payment-provider event idempotency, refund request/approval/provider confirmation, amount ceilings, subscription state transitions and append-only audit rules. Provider selection remains deferred under DEC-021.

### DB-007 — Storage security
Private bucket strategy, object-key format, upload authorization, MIME/size limits, malware handling where appropriate, signed URL expiry, metadata linkage and Storage RLS remain unimplemented/provider-dependent.

### DB-008 — Provider and legal verification
Retention periods, deletion exceptions, privacy/legal obligations, Supabase plan capabilities, backup frequency, restore procedure, RPO/RTO, retention and cost are not verified. Keep them as pre-production gates; do not promise service levels.

## Decision alignment

- DEC-022: founder-business is a distinct logical scope; physical schema still requires technical validation.
- DEC-023: predefined tenant roles only; custom roles deferred.
- DEC-024: contacts isolated by workspace/scope by default.
- DEC-021: payment provider selection deferred.
- DEC-011/012/015/017/018/019/020 remain planning baselines and require implementation evidence before operational claims.

## Phase 0 closeout checklist

- [ ] Repository inventory and root document index fully verified.
- [ ] Every Requirements Vault requirement has an owner, dependency, acceptance test and phase.
- [ ] All 49 dictionary tables mapped to ERD, permission family, RLS family and owner scope.
- [ ] All 13 roles mapped to exact atomic permission keys, including explicit denials.
- [ ] Scope registry, composite FK and polymorphic ownership designs technically reviewed.
- [ ] Privacy, retention and deletion requirements reviewed for intended launch jurisdictions.
- [ ] Actual Supabase plan limits, backup/restore capabilities and cost constraints verified.
- [ ] Deployment and rollback steps rehearsed in a non-production environment.
- [ ] Phase 0 evidence pack reviewed and explicit owner approval obtained before Phase 1.

## Explicit non-claims

No application implementation, production database, authentication, tenant isolation, RLS, file storage, payment processing, backup, monitoring, legal compliance or deployment is claimed as functional or tested. This audit does not authorize Phase 1 coding, paid services or production release.
