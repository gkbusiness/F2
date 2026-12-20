> **Historical planning artifact — status consolidated.** This document is retained for decision history. Its older branch/status statements and checklists are not the current source of truth. Consult [BUSINESSOS_PHASE0_MASTER_READINESS_REPORT.md](BUSINESSOS_PHASE0_MASTER_READINESS_REPORT.md) and [the current Phase 0 readiness report](BUSINESSOS_PHASE0_MASTER_READINESS_REPORT.md) for the latest verified position. Do not treat this older document as evidence that Phase 0 is closed or implementation is complete.

# BusinessOS — Database & Authorization Document Corrections v3

**Date:** 20 December 2026  
**Purpose:** Superseding correction specification for the current Phase 0 database design documents in repository `gkbusiness/F2`.  
**Status:** Planning correction baseline. Not SQL, not deployed RLS, and not proof of implementation.

## 1. Why this correction is required

The current repository contains useful draft documents, but they are not yet mutually consistent:
- The ERD still lists owner decisions as pending even though DEC-009 and DEC-022–DEC-024 have been approved as planning baselines.
- The schema dictionary uses generic `scope_type`/`scope_id` but does not yet define a referentially safe physical model.
- The permission matrix still uses broad labels such as `Full` and `Grant`.
- The RLS matrix groups actors too broadly and does not show CRUD permissions separately for every actor/table combination.
- The data lifecycle document correctly leaves retention and recovery targets uncommitted; those must remain verification gates.

This document supersedes conflicting draft statements. Keep the original history in Git rather than silently erasing decision history.

## 2. Canonical scope model

Use exactly three logical scopes:

| Scope | Meaning | Examples |
|---|---|---|
| `platform` | BusinessOS-wide product governance and curated platform data | platform settings, permission catalogue, curated demo catalogue |
| `founder_business` | The founder's own digital-services business | founder CRM, founder orders, founder projects, founder staff |
| `tenant` | An independently operated customer workspace | tenant CRM, team, orders, projects and billing records |

Rules:
1. A `founder_business` is not a customer tenant and must not be represented as an ordinary customer tenant.
2. A user's membership in one tenant gives no access to another tenant.
3. Platform role assignments are separate from tenant membership roles.
4. Founder staff receive founder-business access only through explicit assignment.
5. Founder staff do not gain customer-tenant access merely because they work for the founder.
6. Super Admin has no blanket right to read customer business content. Support access must be purpose-limited, explicitly granted, time-bounded where practical and audited.
7. Contacts, customer profiles, services and financial records remain scope-isolated by default.
8. No automatic sharing between founder CRM and customer tenants or between customer tenants.

## 3. Physical schema decision — keep unresolved until technical comparison

Do not pretend that a generic `scope_id` safely references multiple unrelated owner tables. PostgreSQL cannot enforce a normal foreign key to one of several unrelated tables based only on a discriminator.

Before production SQL, compare and document:
- **Option A:** dedicated founder-business tables for internal operations plus tenant-owned tables for customer workspaces.
- **Option B:** shared tables with a real scope registry/supertype, constrained scope discriminator, composite unique keys, composite foreign keys, separate RLS predicates and explicit tests.

Choose only after comparing isolation strength, implementation complexity, query correctness, migration cost and maintainability. Do not implement a polymorphic `scope_id` with no referential proof.

Every scope-owned table must document:
- owner scope and owner reference;
- primary key and unique constraints;
- tenant/scope-aware foreign keys;
- indexes used by authorization and common queries;
- deletion/retention behavior;
- exact SELECT/INSERT/UPDATE/DELETE policy intent;
- privileged server-only operations;
- positive and negative tests.

## 4. Tenant-aware relationship integrity

For every parent-child relationship, the database must prove that both records belong to the same scope. A known UUID must never permit a cross-tenant reference.

At minimum, document composite unique keys and composite foreign keys for:
- quotation → quotation versions → quotation items;
- order → project;
- project → milestones, tasks, updates, design reviews and files;
- design review → revisions;
- invoice → invoice items and payment records;
- payment → refund records;
- support ticket → messages;
- tenant → membership → membership roles;
- integration connection → integration events;
- demo entry → versions, tags and quality reviews.

For each relationship record: parent key, child FK, scope key on both sides, database constraint, and a negative test proving mismatched scope is rejected.

## 5. Entity and ERD corrections

The ERD and schema dictionary must use matching names and include these groups:
- Identity: Auth users, profiles.
- Platform/tenant authorization: tenants, tenant memberships, roles, permissions, role permissions, membership roles, platform role assignments, invitations.
- Scope governance: a documented scope-owner strategy; do not imply `scope_id` alone is sufficient.
- CRM: customer profiles, leads, contacts, services and service categories.
- Sales/delivery: quotations, quotation versions, quotation items, orders, projects, milestones, tasks, updates, design reviews, revisions, file metadata.
- Finance: invoices, invoice items, payment records, refund records, subscriptions and subscription events.
- Support/communications: support tickets, ticket messages, notifications.
- Platform content: platform settings and versions, content pages and versions.
- Integrations: integration connections and integration events.
- Experience Center: demo entries, versions, tags, tag links and quality reviews.
- Governance: audit logs and data-export records where required by the approved export workflow.

Ownership must be explicitly classified for every entity. Do not assign a single `tenant_id` to platform-only tables or use a tenant role to grant platform permissions.

## 6. Role and permission model

Initial tenant roles are predefined and governed. Custom tenant role creation is deferred.

Platform roles and tenant roles are separate. A tenant role must never grant platform Owner, Super Admin or global governance permissions.

Replace broad `Full` and `Grant` terms with atomic permission keys and scope conditions. Suggested key format:
- `platform.settings.read`
- `platform.settings.update`
- `platform.users.invite`
- `platform.users.manage`
- `tenant.members.read`
- `tenant.members.invite`
- `tenant.members.manage`
- `leads.read`, `leads.create`, `leads.update`, `leads.assign`
- `quotations.read`, `quotations.create`, `quotations.issue`, `quotations.approve`
- `orders.read`, `orders.create`, `orders.update`
- `projects.read`, `projects.create`, `projects.update`, `projects.assign`
- `tasks.read_assigned`, `tasks.update_assigned`, `tasks.assign`
- `designs.submit`, `designs.review`, `designs.approve`
- `tickets.read_assigned`, `tickets.reply`, `tickets.manage`
- `invoices.read`, `invoices.create`
- `payments.reconcile`, `refunds.request`, `refunds.approve`
- `analytics.read`, `audit.read`, `data.export`
- `ai.use`, `integrations.manage`

A permission grant must specify scope and, where applicable, record assignment, action, resource and expiry. Sensitive operations require server-side validation and audit. Separation of duties applies where a person must not approve their own high-impact request.

## 7. RLS actor matrix — required separate actor rows

The RLS document must separately model:
1. Anonymous visitor.
2. Authenticated user with no workspace membership.
3. Platform Owner.
4. Platform Super Admin.
5. Founder-business Owner.
6. Founder-business assigned staff.
7. Customer tenant Owner.
8. Customer tenant Admin.
9. Customer tenant Manager.
10. Customer tenant assigned staff (with role-specific assignments).
11. Customer/member user.

For every table, each actor needs separate `SELECT`, `INSERT`, `UPDATE`, and `DELETE` decisions. Use `Allow`, `Deny`, or `Conditional: permission + same-scope + assignment`; do not use vague phrases such as “Full access”.

Baseline rules:
- Deny by default.
- Derive identity from the verified session, never from browser-supplied user/role/scope values.
- Verify active membership and permission in the same tenant for each tenant action.
- Verify explicit founder-business assignment for founder staff.
- Platform authorization uses separate platform role assignments.
- Customer-visible fields/messages/files must be explicitly designated.
- Private/internal notes and staff-only files are denied to customers.
- Payment verification, refunds, role escalation, data exports, account suspension, global settings and secret operations use trusted server-side workflows with audit.
- Service-role credentials never enter frontend code or client bundles.

## 8. Permission matrix corrections

The matrix must distinguish:
- platform governance;
- founder-business operations;
- tenant administration;
- assigned staff work;
- customer-owned records;
- sensitive/privileged workflows.

The current high-level role table can remain as a readable overview, but it cannot be the enforcement specification. Add a detailed permission catalogue mapping every role to atomic permission keys and explicit scope. Super Admin must not be treated as Owner. Customer access is limited to its own tenant and explicitly linked records. Staff access is assignment-scoped unless an explicitly approved team-level permission exists.

## 9. Data lifecycle, backup and recovery

Keep these items **TBD / Verification Required** until evidence exists:
- retention periods by data category;
- legal/accounting retention obligations;
- Supabase backup and restore features for the selected plan;
- storage-object backup behavior;
- restore-test result;
- RPO and RTO;
- provider cost and plan limits.

Do not claim automated backups, successful restore, disaster recovery, legal compliance or specific retention guarantees without documented evidence. GitHub source control is not a database backup.

## 10. Required review evidence before Phase 0 closeout

- [ ] Decision Register v3 is in the repository root.
- [ ] ERD and Schema Dictionary use the same entity names and scope model.
- [ ] No obsolete “Owner confirmation pending” text remains for already approved DEC items.
- [ ] Physical scope strategy is documented, or explicitly marked as an implementation blocker with alternatives compared.
- [ ] Parent-child relationship matrix includes scope-aware constraints.
- [ ] Permission matrix has atomic keys and no ambiguous `Full`/`Grant` enforcement terms.
- [ ] RLS matrix has separate actor rows and CRUD decisions.
- [ ] Founder-business Owner/staff are distinguished from platform Owner/Super Admin and tenant roles.
- [ ] Retention/backup/RPO/RTO claims remain evidence-based.
- [ ] README links resolve to the current root filenames.
- [ ] Open Verification Register is updated with evidence, not assumptions.

**Phase status:** Phase 0 remains OPEN. No production SQL, authentication implementation, RLS deployment, frontend feature or Phase 1 work is claimed by this document.
