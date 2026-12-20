> **Historical planning artifact — status consolidated.** This document is retained for decision history. Its older branch/status statements and checklists are not the current source of truth. Consult [BUSINESSOS_TABLE_LEVEL_CROSSWALK.md](BUSINESSOS_TABLE_LEVEL_CROSSWALK.md) and [the current Phase 0 readiness report](BUSINESSOS_PHASE0_MASTER_READINESS_REPORT.md) for the latest verified position. Do not treat this older document as evidence that Phase 0 is closed or implementation is complete.

# BusinessOS — Database Design Correction Addendum

**Date:** 20 December 2026  
**Applies to:** Database ERD, Schema Dictionary, Permission Matrix, RLS Policy Matrix, Data Lifecycle & Migration Plan  
**Status:** Approved planning corrections; source documents still require editing and re-review.

This addendum translates DEC-022 through DEC-024 and the database consistency audit into concrete document edits. It is not production SQL and does not mean RLS is deployed.

## A. Scope model

Use three distinct logical scopes:
1. `platform` — global product configuration, platform identities/roles and platform governance.
2. `founder_business` — founder's own digital-services business and its operational records.
3. `tenant` — an independently operated customer workspace.

Rules:
- `founder_business` is not a customer tenant and must not be represented as an ordinary tenant.
- A customer user may hold memberships in multiple customer tenants, each with independent role grants.
- Platform role assignment is separate from tenant membership roles.
- Founder staff receive founder-business access only when explicitly assigned.
- Founder staff must not gain customer-tenant access merely because they work for the founder.
- Platform Super Admin access must be explicit, audited, and limited to legitimate platform operations; it is not a blanket right to read customer business content.

## B. Physical schema design requirement

For each scope-owned table, document:
- `scope_type` (constrained enum/domain, not arbitrary text),
- scope owner reference appropriate to that scope,
- primary key and unique constraints,
- tenant/scope-aware foreign keys,
- indexes for authorization and common queries,
- deletion/retention behavior,
- exact RLS predicate and server-only exceptions.

Do not implement a generic `scope_id` without a constraint that proves the referenced owner exists and matches `scope_type`.

Physical strategy remains a technical design choice:
- Option 1: dedicated founder-business tables for internal operational data plus tenant tables for customer workspaces.
- Option 2: shared tables with strict composite scope keys, separate policies, and enforced foreign keys.

Choose only after comparing complexity, isolation, migration burden and query correctness. Do not generate production SQL until the choice is documented and reviewed.

## C. Tenant-aware relationship integrity

For every tenant-owned parent-child relation, enforce that parent and child share the same tenant/scope. A child must not reference a parent from another tenant even if the parent UUID is known.

Create a relationship matrix with:
- parent entity and unique key,
- child entity and foreign key,
- scope key on both sides,
- composite foreign-key/unique-key rule,
- expected denial test for mismatched scope.

Apply this to quotations/items, orders/projects, projects/tasks, projects/files, invoices/items, support tickets/messages, memberships/roles and other parent-child relations.

## D. Contact and service catalogue rules

- Contacts and customer profiles are scoped to one founder-business or one customer tenant.
- No automatic cross-tenant contact sharing.
- No automatic sharing from founder-business CRM to a customer tenant.
- Services and service categories must have explicit ownership scope.
- A customer tenant's service catalogue must not become visible to another tenant.
- Any future cross-workspace sharing requires explicit authorization, consent/privacy review, revocation behavior and audit trail.

## E. Role and permission rules

- Initial tenant roles are predefined and governed.
- Custom tenant role creation is deferred.
- Tenant roles cannot grant platform permissions.
- Replace broad `Full`/`Grant` labels with atomic permission keys and explicit scope.
- Sensitive actions should use least privilege and, where appropriate, a second approval.
- Role assignment, revocation and permission changes must be audited.
- Platform roles and founder-business staff assignments remain distinct from customer tenant roles.

## F. RLS matrix additions

Add actor rows for:
- Platform service/system context,
- Platform Super Admin,
- Founder-business Owner,
- Founder-business assigned staff,
- Customer tenant Owner,
- Customer tenant Admin,
- Customer tenant Manager,
- Customer tenant staff,
- Customer tenant member/customer.

For each table and actor, define SELECT/INSERT/UPDATE/DELETE separately. Use deny-by-default. Distinguish user-facing reads from privileged server-side workflows. Test both allowed and denied paths, including guessed IDs and cross-scope references.

## G. Data lifecycle and backup clarifications

- Retention periods remain TBD pending legal and provider verification.
- Recovery windows are policy targets only until tested against actual provider capability.
- Backup frequency, restore guarantees and RPO/RTO remain uncommitted until plan limits and restore tests are verified.
- Do not claim automated backups, successful restore, or disaster recovery until configured and evidenced.

## H. Required review evidence

Before Phase 0 closeout:
- Updated ERD and schema dictionary have a complete entity crosswalk.
- Every entity has explicit scope ownership.
- Permission matrix contains atomic keys and scoped actors.
- RLS matrix covers all scopes and CRUD operations.
- Relationship matrix documents tenant-aware foreign keys.
- Negative tests are specified for cross-tenant access, cross-scope references, role escalation and unauthorized export.
- Retention/backup uncertainties remain clearly marked pending.
- Decision Register v3 records DEC-022 through DEC-024.

Before any production database work:
- Owner explicitly authorizes the next phase.
- Repository and source files are audited.
- Physical schema design and migrations are reviewed.
- RLS policies are implemented and tested in a non-production environment.
- No real customer data is used until access controls and privacy safeguards are verified.
