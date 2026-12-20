# BusinessOS — Physical Schema Strategy & Constraint Design

**Version:** 1.0  
**Status:** Technical proposal for review; not executable SQL and not a final migration decision.

## 1. Problem to solve

The logical model has three ownership scopes:
- `platform`: global BusinessOS governance/catalogue.
- `founder_business`: founder-operated services business.
- `tenant`: independently operated customer workspace.

A generic `scope_type` + `scope_id` pair pointing at unrelated owner tables is not a referentially safe foreign key. A polymorphic ID must not be treated as database-enforced ownership.

## 2. Physical strategy options

| Option | Design | Strengths | Costs/risks |
|---|---|---|---|
| A — Split business tables | Separate founder-business and tenant tables for each business entity | Strong natural isolation; straightforward owner FKs | Duplicated schema/migrations; shared workflows and reporting become more complex |
| B — Constrained scope registry | One `business_scopes` supertype row with an enforced owner reference; shared business tables reference the scope row | Shared workflow model; one scope FK and consistent query patterns | Registry constraints and RLS joins must be carefully designed and tested |
| C — Unconstrained polymorphic IDs | `scope_type` + arbitrary UUID with application-only validation | Superficially flexible | **Rejected:** no real FK guarantee; easy to create orphan/cross-scope references |

## 3. Recommended proposal

Prefer **Option B — constrained scope registry**, subject to PostgreSQL review and isolation tests.

Proposed registry shape (conceptual, not SQL):
- `business_scopes.id` — primary UUID.
- `business_scopes.scope_type` — only `founder_business` or `tenant`.
- `business_scopes.founder_business_id` — nullable FK to founder_businesses.
- `business_scopes.tenant_id` — nullable FK to tenants.
- CHECK: founder_business scope requires founder_business_id and forbids tenant_id; tenant scope requires tenant_id and forbids founder_business_id.
- UNIQUE constraint on each non-null owner reference, so one owner cannot silently map to multiple scope records.
- Composite UNIQUE key on `(id, scope_type)` for typed downstream relationships if needed.
- Platform-owned records remain platform-owned and do not masquerade as a business scope.

Every business-owned operational table should carry a non-null `scope_id` FK to `business_scopes`. Same-scope parent-child relationships should use composite unique/FK pairs such as `UNIQUE(scope_id, id)` on parent and `FOREIGN KEY(scope_id, parent_id)` on child. This prevents a child in one business scope from referencing a parent in another scope.

Avoid duplicating `tenant_id` into every child table unless there is a reviewed reason; the registry maps a tenant scope to its tenant. If tenant_id is duplicated for query performance, enforce its consistency with a composite FK, never application-only checks.

## 4. File ownership strategy

Do not use `files_metadata(parent_type,parent_id)` as the only ownership guarantee.

Preferred options:
1. Explicit typed link tables per supported parent type (project file, ticket attachment, design revision file, etc.) with real FKs and a shared `scope_id`.
2. A parent registry with typed owner tables and database constraints that prove each parent exists.

Select the supported parent types from actual product journeys. File object authorization must resolve the metadata row, parent scope, customer visibility and assignment before issuing a short-lived signed URL. Buckets remain private by default. Storage policies must mirror the database ownership rules.

## 5. Integration ownership strategy

Avoid one polymorphic `owner_type/owner_id` without referential integrity.

Preferred proposal:
- Separate platform-owned integration connection records from business-scope-owned connection records, or use an explicit owner registry with real FK constraints.
- Secret material is stored only in protected server-side secret storage; database/client APIs expose safe metadata only.
- Integration events reference a concrete connection FK and inherit its scope.
- Revoke/rotate tokens through audited server-side workflows.

## 6. Required constraints by relationship family

| Parent → child | Required invariant |
|---|---|
| scope → CRM/customer/service | Same scope |
| quotation → versions → items | Same scope; issued version immutable |
| quotation → order | Same scope; conversion idempotent |
| order → project | Same scope; valid order state |
| project → milestone/task/update/review | Same scope; assignment and visibility checks |
| design review → revision | Same scope; revision sequence unique |
| project/ticket/revision → file link | Same scope; typed FK |
| invoice → invoice items/payment | Same scope; issued invoice immutable |
| payment → refund | Same scope; refund amount cannot exceed refundable balance |
| ticket → messages | Same scope; internal/customer visibility |
| subscription → events | Same scope; provider event unique per provider/account |
| integration connection → events | Concrete connection FK and same owner scope |
| demo → versions/tags/reviews | Platform scope; version/review lifecycle |

## 7. PostgreSQL review checklist

Before SQL is authored:
- Confirm owner registry CHECK/UNIQUE/FK design and concurrent creation behavior.
- Confirm composite key and FK naming conventions.
- Define ON DELETE behavior (RESTRICT by default for financial/audit; no broad cascade).
- Define state CHECK constraints and allowed transitions.
- Define partial/unique indexes for active membership, invitations, idempotency keys and provider events.
- Confirm RLS helper functions use trusted identity, stable search_path and no privilege escalation.
- Validate query plans for scope joins and RLS predicates.
- Test positive and negative cases using separate authenticated role fixtures.
- Run migrations and rollback rehearsal on disposable non-production data.

## 8. Decision status

This proposal reduces ambiguity but is not final DDL. Option B is recommended for technical review; no production schema, migration or database security is claimed as implemented. Final technical review and Owner acceptance are required before Phase 1 database work.
