# BusinessOS — Logical Database ERD

**Version:** 1.0  
**Date:** 20 December 2026  
**Status:** Corrected planning design — requires final Phase 0 verification  
**Supersedes:** Earlier draft ERD v0.1 where conflicting  
**Scope:** Logical data model only; not executable SQL or deployed database/RLS.

> No authentication, database, RLS, payment, storage, backup or integration functionality is claimed as implemented or tested.

## 1. Canonical modelling rules

1. Supabase Auth `auth.users` is the identity source; never create a second password store.
2. `profiles` stores application profile data and references the Auth user.
3. Three logical scopes are distinct: `platform`, `founder_business`, `tenant`.
4. A customer tenant is never the founder's internal business.
5. A user may hold multiple tenant memberships; each membership has independent status and tenant-scoped roles.
6. Platform role assignments are separate from tenant membership roles.
7. Initial tenant roles are predefined and governed. Custom tenant roles are deferred.
8. Contacts, leads, customer profiles, services and financial records are isolated by scope by default.
9. Cross-scope and cross-tenant references must be rejected by database constraints, not merely frontend checks.
10. Money uses integer minor units and ISO currency code. File bytes stay in private object storage; the database stores metadata.
11. Sensitive state changes use trusted server-side workflows and append-only audit evidence.
12. Physical schema must prove referential integrity. A free-form `(scope_type, scope_id)` pair without a real FK is not acceptable.

## 2. Recommended physical scope registry

**Recommended planning choice:** use a constrained `business_scopes` registry for founder-business and tenant-owned operational data, with separate platform-owned tables. This avoids duplicating every business module while retaining a real FK target.

Logical registry:
- `founder_businesses`: one governed founder-operated business record.
- `business_scopes`: one row per founder-business or tenant business scope; fields include `id`, `scope_type` (`founder_business` or `tenant`), `tenant_id` nullable, `founder_business_id` nullable, status and timestamps.
- A CHECK constraint requires exactly one owner reference consistent with `scope_type`.
- Unique constraints prevent multiple scope rows for the same owner.
- `business_scopes(id, scope_type)` and `business_scopes(id, tenant_id)` are candidate composite unique keys where needed.
- Every shared business-owned table references `business_scopes(id)` and carries `scope_id`.
- Tenant-owned high-risk rows should also carry `tenant_id` for direct RLS/index filtering, with a composite FK proving that `scope_id` and `tenant_id` identify the same tenant scope. Founder rows have no tenant_id.
- Platform-only data does not use `business_scopes`; it remains in platform-owned tables.
- Do not implement until constraints, Supabase RLS helper behavior and negative tests are reviewed.

This is a recommended logical/physical direction, not an implemented schema. If technical review identifies a material weakness, record the alternative and evidence before changing it.

## 3. Logical ERD — identity and authorization

```mermaid
erDiagram
    AUTH_USERS ||--o| PROFILES : has
    FOUNDER_BUSINESSES ||--|| BUSINESS_SCOPES : owns
    TENANTS ||--|| BUSINESS_SCOPES : owns
    BUSINESS_SCOPES ||--o{ TENANT_MEMBERSHIPS : contains_scope
    PROFILES ||--o{ TENANT_MEMBERSHIPS : joins
    TENANT_MEMBERSHIPS ||--o{ MEMBERSHIP_ROLES : assigned
    TENANT_ROLES ||--o{ MEMBERSHIP_ROLES : grants
    PLATFORM_ROLES ||--o{ PLATFORM_ROLE_ASSIGNMENTS : grants
    AUTH_USERS ||--o{ PLATFORM_ROLE_ASSIGNMENTS : receives
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : included
    PLATFORM_ROLES ||--o{ ROLE_PERMISSIONS : maps_platform
    TENANT_ROLES ||--o{ ROLE_PERMISSIONS : maps_tenant
    TENANTS ||--o{ INVITATIONS : issues
    TENANT_ROLES ||--o{ INVITATIONS : proposed
    AUTH_USERS ||--o{ AUDIT_LOGS : actor
```

## 4. Logical ERD — founder and tenant business operations

```mermaid
erDiagram
    BUSINESS_SCOPES ||--o{ CUSTOMER_PROFILES : owns
    BUSINESS_SCOPES ||--o{ LEADS : owns
    BUSINESS_SCOPES ||--o{ SERVICES : owns
    BUSINESS_SCOPES ||--o{ SERVICE_CATEGORIES : owns
    LEADS ||--o{ CONTACTS : has
    CUSTOMER_PROFILES ||--o{ CONTACTS : associated
    LEADS ||--o{ QUOTATIONS : receives
    CUSTOMER_PROFILES ||--o{ QUOTATIONS : receives
    QUOTATIONS ||--o{ QUOTATION_VERSIONS : versions
    QUOTATION_VERSIONS ||--o{ QUOTATION_ITEMS : contains
    QUOTATIONS ||--o| ORDERS : converts_to
    BUSINESS_SCOPES ||--o{ ORDERS : owns
    ORDERS ||--o{ PROJECTS : initiates
    PROJECTS ||--o{ PROJECT_MILESTONES : contains
    PROJECTS ||--o{ PROJECT_TASKS : contains
    PROJECTS ||--o{ PROJECT_UPDATES : records
    PROJECTS ||--o{ DESIGN_REVIEWS : has
    DESIGN_REVIEWS ||--o{ DESIGN_REVISIONS : tracks
    PROJECTS ||--o{ FILES_METADATA : stores
```

## 5. Logical ERD — finance, subscriptions and support

```mermaid
erDiagram
    BUSINESS_SCOPES ||--o{ INVOICES : owns
    ORDERS ||--o{ INVOICES : billed_by
    INVOICES ||--|{ INVOICE_ITEMS : contains
    INVOICES ||--o{ PAYMENT_RECORDS : paid_by
    PAYMENT_RECORDS ||--o{ REFUND_RECORDS : may_refund
    BUSINESS_SCOPES ||--o{ SUBSCRIPTIONS : billing_scope
    SUBSCRIPTIONS ||--o{ SUBSCRIPTION_EVENTS : changes
    BUSINESS_SCOPES ||--o{ SUPPORT_TICKETS : owns
    SUPPORT_TICKETS ||--o{ TICKET_MESSAGES : contains
    AUTH_USERS ||--o{ NOTIFICATIONS : receives
    BUSINESS_SCOPES ||--o{ NOTIFICATIONS : optional_scope
```

## 6. Logical ERD — platform content, integrations and Experience Center

```mermaid
erDiagram
    PLATFORM_SETTINGS ||--o{ PLATFORM_SETTING_VERSIONS : versions
    CONTENT_PAGES ||--o{ CONTENT_PAGE_VERSIONS : versions
    BUSINESS_SCOPES ||--o{ INTEGRATION_CONNECTIONS : owns_optional
    INTEGRATION_CONNECTIONS ||--o{ INTEGRATION_EVENTS : records
    DEMO_ENTRIES ||--o{ DEMO_VERSIONS : versions
    DEMO_ENTRIES ||--o{ DEMO_TAG_LINKS : tagged
    DEMO_TAGS ||--o{ DEMO_TAG_LINKS : applied
    DEMO_VERSIONS ||--o{ DEMO_QUALITY_REVIEWS : reviewed
```

Integration connections may also be platform-owned; model this with a separate platform owner reference or platform integration table. Do not use an unvalidated polymorphic owner ID.

## 7. Ownership classification

| Entity group | Owner scope | Key boundary |
|---|---|---|
| Auth users / profiles | Identity | Auth user controls identity; profile is not a password store |
| Tenants / founder businesses / business scopes | Platform registry | Distinct owner scopes; tenant is customer workspace |
| Tenant memberships / invitations | Tenant | Active membership required; invite grants no access before acceptance |
| Platform roles / assignments | Platform | Owner-controlled and separate from tenant roles |
| Tenant roles / membership roles | Tenant catalogue/assignment | Predefined roles only; no platform privilege |
| Permissions / role permissions | Platform catalogue | Stable atomic keys; scope-specific role mapping |
| CRM, contacts, services, categories | Founder-business or tenant | Same scope for all linked records |
| Quotations, orders, projects, delivery | Founder-business or tenant | Same-scope composite relationships |
| Files | Same scope as parent | Private storage and explicit sharing |
| Invoices, payments, refunds | Same billing scope | Server-verified provider state; audit |
| Subscriptions | Billing account scope | No payment-provider secrets in ordinary rows |
| Support | Founder-business or tenant | Customer-visible and internal messages separated |
| Notifications | User + optional business scope | Recipient can read own notifications only |
| Settings/content/demo catalogue | Platform | Public reads only for published/approved records |
| Integrations | Platform or one business scope | Separate owner model; secret values external |
| Audit/export records | Explicit actor and scope | Append-only to ordinary application roles |

## 8. Integrity and cardinality requirements

- `profiles.auth_user_id` unique and FK to Auth identity.
- `business_scopes` has a real FK to exactly one owner record; scope type and owner reference must agree.
- Every business-owned table has `scope_id`; tenant-owned high-risk rows additionally carry `tenant_id`.
- Every child table has a composite unique/FK pattern that proves same scope as its parent.
- Role scope must match membership scope; platform roles cannot be assigned through tenant membership.
- One quotation converts to at most one order unless a later approved business rule allows split orders.
- Issued quotation versions are immutable; edits create a new version.
- An invoice has one or more items; multiple payment attempts are possible.
- Refund amount cannot exceed eligible captured amount; approval and provider confirmation are server-side.
- Provider event IDs and idempotency keys are unique within the provider/account boundary.
- Audit rows are append-only to ordinary application roles.
- Financial/audit records are not cascade-deleted. Use explicit restrict, archival or approved retention workflow.
- Storage object access is authorized from metadata and parent scope; a guessed storage key grants no access.

## 9. Decisions resolved vs still open

Resolved planning decisions:
- DEC-009: multi-tenant memberships are supported with independent membership/roles.
- DEC-022: founder-business is a distinct logical scope.
- DEC-023: predefined tenant roles only at launch.
- DEC-024: contacts isolated by scope/workspace by default.

Still requiring verification/design evidence:
- Final PostgreSQL DDL and composite constraints.
- Supabase RLS helper functions and policy tests.
- Exact retention periods and legal requirements.
- Storage provider/bucket policies when uploads are scheduled.
- Backup/restore capabilities and plan limits.
- Index/query plan validation at realistic scale.

## 10. Acceptance checklist

- [ ] Every schema table appears in this ERD or is explicitly classified as a support table.
- [ ] Every ERD entity has a schema dictionary entry.
- [ ] All business-owned records have a valid scope FK strategy.
- [ ] All parent-child relationships have same-scope constraints.
- [ ] Platform, founder-business and tenant access paths are separate.
- [ ] No unresolved DEC item is described as awaiting owner confirmation.
- [ ] Positive and negative authorization tests are specified.
- [ ] No implementation or security claim is made without evidence.
