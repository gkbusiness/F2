> **Historical planning artifact — status consolidated.** This document is retained for decision history. Its older branch/status statements and checklists are not the current source of truth. Consult [BUSINESSOS_PHASE0_DATABASE_AUTHORIZATION_DEEP_AUDIT.md](BUSINESSOS_PHASE0_DATABASE_AUTHORIZATION_DEEP_AUDIT.md) and [the current Phase 0 readiness report](BUSINESSOS_PHASE0_MASTER_READINESS_REPORT.md) for the latest verified position. Do not treat this older document as evidence that Phase 0 is closed or implementation is complete.

# BusinessOS — Database & Authorization Consistency Audit

**Date:** 20 December 2026  
**Repository:** `gkbusiness/F2`, branch `main`  
**Scope:** Logical ERD, Schema Dictionary, Permission Matrix, RLS Policy Matrix, Data Lifecycle & Migration Plan  
**Audit type:** Read-only cross-document review  
**Status:** Findings recorded; corrections required before Phase 0 closeout.

## 1. Findings

### DB-AUD-001 — Founder-business scope is inconsistent between ERD and schema dictionary
**Severity:** High  
The ERD shows several records as tenant-owned (for example customer profiles and services), while the schema dictionary allows `founder_business` and `tenant` scope for those same business records. The RLS matrix defines three scopes: `platform`, `founder_business`, and `tenant`.

**Required correction:** Make the ERD show explicit scope ownership for every relevant entity. Founder-business must be a distinct, governed internal business scope, not an ordinary customer tenant. Customer tenant rows must remain tenant-scoped. Do not rely on a free-form scope string as the security boundary.

### DB-AUD-002 — Founder-business physical model remains unresolved
**Severity:** High  
The schema dictionary explicitly leaves the physical implementation choice open: dedicated founder-business tables or a constrained shared-scope model.

**Recommended planning baseline:** Use a distinct `founder_business` scope in the logical model. At physical-design time, choose either dedicated tables or a shared model with enforced scope keys, composite foreign keys, and separate authorization policies. The implementation choice must be justified and tested before SQL is written.

### DB-AUD-003 — ERD and schema dictionary entity/relationship coverage is incomplete
**Severity:** Medium  
The ERD does not fully represent all dictionary entities and ownership relationships. Examples requiring explicit alignment include service categories, refunds, integration connections/events, content versions, and scope ownership for CRM/service records.

**Required correction:** Add a one-to-one entity inventory crosswalk: every table in the dictionary must appear in the ERD or be explicitly documented as an implementation/support table; every ERD entity must have a dictionary entry. Document cardinalities and optional relationships.

### DB-AUD-004 — Tenant-aware relationship constraints need a complete mapping
**Severity:** High  
The documents state that tenant-owned relationships must prevent cross-tenant references, but the exact composite key pattern is not mapped for every parent-child relationship.

**Required correction:** Create a relationship constraint matrix identifying parent key, child key, tenant/scope key, uniqueness rule, and cross-scope denial test for every tenant-owned relation. This is a design task, not permission to generate production SQL immediately.

### DB-AUD-005 — Custom role policy remains open
**Severity:** Medium  
The ERD and Permission Matrix leave open whether tenant Admins may create custom roles. Tenant role assignment must never create platform-level privileges.

**Recommended planning baseline:** Launch with predefined, governed tenant roles only. Custom roles can be considered later after permission-composition, audit, support and escalation rules are designed and tested. Platform roles remain separately assigned and controlled.

### DB-AUD-006 — Customer contact sharing across workspaces remains open
**Severity:** High  
The ERD asks whether contacts may be shared across tenant workspaces. The safest default is no sharing.

**Recommended planning baseline:** Customer contacts are scoped to one founder-business or one customer tenant. No cross-workspace contact sharing by default. Any future sharing must be an explicit, consent-aware feature with independent access grants and audit controls.

### DB-AUD-007 — Permission matrix has ambiguous “Full” and “Grant” labels
**Severity:** Medium  
High-level labels such as Owner “Full” and Admin “Grant” do not identify exact permission keys, scope, assignment, or separation-of-duties constraints.

**Required correction:** Convert each capability into atomic permission keys with explicit scope, assignment conditions, sensitive-action approval, and audit requirements. “Full” must never bypass tenant isolation, legal restrictions, or secret-handling rules.

### DB-AUD-008 — Founder-business is not fully represented in RLS table matrix
**Severity:** High  
The RLS matrix defines `founder_business` as a scope and refers to founder-business access in some rows, but its table matrix mainly groups platform roles and tenant actors.

**Required correction:** Add founder-business Owner and assigned founder staff as explicit actors; specify per-operation access for SELECT/INSERT/UPDATE/DELETE and server-only workflows. Ensure founder staff cannot browse customer tenant data by default.

### DB-AUD-009 — Retention approval must not be confused with exact retention periods
**Severity:** Medium  
The data lifecycle baseline is approved in principle, but individual retention periods remain TBD.

**Required correction:** Keep periods TBD until applicable law, accounting/security needs, and provider backup expiry are verified. Do not convert the broad planning approval into a fabricated 30-day/one-year/etc. retention promise.

### DB-AUD-010 — Backup plan is principles-only, not a configured backup service
**Severity:** Medium  
The lifecycle plan correctly says backups, restores and retention jobs are not configured or tested.

**Required correction:** Preserve this truth. Verify the selected Supabase plan and actual storage provider behavior before specifying backup frequency, recovery guarantees, or RPO/RTO.

## 2. Recommended planning decisions under delegated Phase 0 approval

The Owner delegated approval of reasonable, non-conflicting Phase 0 planning baselines. Record these as planning decisions only:

- **DEC-022 — Founder-business scope:** APPROVED. Model the founder-operated service business as a distinct `founder_business` scope, separate from platform-wide records and customer tenants. The exact physical schema strategy remains a later technical design choice.
- **DEC-023 — Tenant custom roles:** APPROVED. Initial release planning uses predefined, governed tenant roles only. Custom tenant role creation is deferred until separately designed and reviewed. Platform roles remain a separate assignment system.
- **DEC-024 — Customer contact sharing:** APPROVED. Contacts are workspace/scope isolated by default; no automatic cross-tenant or founder-to-tenant sharing. Any future sharing requires explicit product design, authorization, consent/privacy review, and audit.

These decisions do not authorize Phase 1, production SQL, RLS deployment, paid services, or use of real customer data.

## 3. Cross-document correction checklist

- [ ] Update ERD ownership labels to show `platform`, `founder_business`, and `tenant` scopes consistently.
- [ ] Add founder-business actors and scope operations to the RLS matrix.
- [ ] Crosswalk every schema dictionary entity to an ERD entity or explicitly classify it as a support table.
- [ ] Add service categories, refunds and integration entities to the ERD where applicable.
- [ ] Add relationship-level tenant/scope composite key requirements.
- [ ] Convert broad role labels into atomic permissions and scoped conditions.
- [ ] Keep retention periods and RPO/RTO TBD pending verification.
- [ ] Keep backup/restore claims marked not configured and not tested.
- [ ] Update decision register with DEC-022 through DEC-024.
- [ ] Re-review all five documents after edits.

## 4. Phase 0 conclusion

The reviewed documents have a strong security direction but are not yet fully consistent. Phase 0 remains **open** until the correction checklist is addressed and the repository is re-audited. No production database, authentication, RLS, backup or payment functionality is claimed as implemented or tested.
