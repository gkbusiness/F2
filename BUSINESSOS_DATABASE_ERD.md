# BusinessOS — Logical Database ERD (Phase 0)

**Status:** Designed draft — Owner review required  
**Version:** 0.1  
**Date:** 20 December 2026  
**Purpose:** Define the logical relationships before production SQL or application implementation.

> This is a planning artifact. It is not executable SQL, and no database, authentication flow, RLS policy, or integration is claimed to be deployed or tested.

## 1. Modelling rules

1. `auth.users` (managed by Supabase Auth) is the authentication identity source. Do not create a second password store.
2. `profiles` contains application-facing user profile data and references the Auth user ID.
3. A `tenant` is a customer-operated business workspace. The founder-operated service business is a separate platform operating context and must not be silently treated as an ordinary customer tenant.
4. Tenant-owned records carry `tenant_id` directly or are reachable only through a tenant-scoped parent with composite constraints. The final implementation should prefer a direct `tenant_id` on high-risk and frequently queried records.
5. Platform-owned records use platform scope and must not be exposed through tenant policies.
6. User membership and role assignment are separate: one user may have multiple memberships, and membership in one tenant grants no access to another.
7. Every relationship between tenant-owned records must prevent cross-tenant references.
8. Money uses integer minor units (e.g. paise) plus ISO currency code.
9. File bytes live in an approved private object-storage provider; the database stores metadata and ownership only.
10. State changes for sensitive workflows are auditable and validated server-side.

## 2. Logical ERD — identity, tenant, and authorization

```mermaid
erDiagram
    AUTH_USERS ||--o| PROFILES : has
    PROFILES ||--o{ TENANT_MEMBERSHIPS : joins
    TENANTS ||--o{ TENANT_MEMBERSHIPS : contains
    TENANT_MEMBERSHIPS ||--o{ MEMBERSHIP_ROLES : assigned
    ROLES ||--o{ MEMBERSHIP_ROLES : grants
    ROLES ||--o{ ROLE_PERMISSIONS : maps
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : included
    AUTH_USERS ||--o{ PLATFORM_ROLE_ASSIGNMENTS : receives
    ROLES ||--o{ PLATFORM_ROLE_ASSIGNMENTS : grants
    TENANTS ||--o{ INVITATIONS : issues
    ROLES ||--o{ INVITATIONS : proposed_role
    AUTH_USERS ||--o{ AUDIT_LOGS : actor
```

## 3. Logical ERD — sales and service delivery

```mermaid
erDiagram
    TENANTS ||--o{ CUSTOMER_PROFILES : has
    TENANTS ||--o{ LEADS : owns
    LEADS ||--o{ CONTACTS : has
    CUSTOMER_PROFILES ||--o{ CONTACTS : associated
    TENANTS ||--o{ SERVICES : offers
    LEADS ||--o{ QUOTATIONS : receives
    CUSTOMER_PROFILES ||--o{ QUOTATIONS : receives
    QUOTATIONS ||--o{ QUOTATION_VERSIONS : versions
    QUOTATION_VERSIONS ||--o{ QUOTATION_ITEMS : contains
    QUOTATIONS ||--o| ORDERS : converts_to
    CUSTOMER_PROFILES ||--o{ ORDERS : places
    ORDERS ||--o{ PROJECTS : initiates
    PROJECTS ||--o{ PROJECT_MILESTONES : contains
    PROJECTS ||--o{ PROJECT_TASKS : contains
    PROJECTS ||--o{ PROJECT_UPDATES : records
    PROJECTS ||--o{ DESIGN_REVIEWS : has
    DESIGN_REVIEWS ||--o{ DESIGN_REVISIONS : tracks
    PROJECTS ||--o{ FILES_METADATA : stores
```

## 4. Logical ERD — finance and support

```mermaid
erDiagram
    TENANTS ||--o{ INVOICES : issues
    ORDERS ||--o{ INVOICES : billed_by
    INVOICES ||--o{ INVOICE_ITEMS : contains
    INVOICES ||--o{ PAYMENT_RECORDS : paid_by
    TENANTS ||--o{ SUBSCRIPTIONS : subscribes
    SUBSCRIPTIONS ||--o{ SUBSCRIPTION_EVENTS : changes
    TENANTS ||--o{ SUPPORT_TICKETS : opens
    SUPPORT_TICKETS ||--o{ TICKET_MESSAGES : contains
    AUTH_USERS ||--o{ NOTIFICATIONS : receives
    TENANTS ||--o{ NOTIFICATIONS : scopes
    AUTH_USERS ||--o{ AUDIT_LOGS : performs
```

## 5. Logical ERD — platform content and Experience Center

```mermaid
erDiagram
    PLATFORM_SETTINGS ||--o{ PLATFORM_SETTING_VERSIONS : versions
    CONTENT_PAGES ||--o{ CONTENT_PAGE_VERSIONS : versions
    SERVICES ||--o{ SERVICE_CATEGORIES : categorized_by
    DEMO_ENTRIES ||--o{ DEMO_VERSIONS : versions
    DEMO_ENTRIES ||--o{ DEMO_TAG_LINKS : tagged
    DEMO_TAGS ||--o{ DEMO_TAG_LINKS : applied
    DEMO_VERSIONS ||--o{ DEMO_QUALITY_REVIEWS : reviewed
```

## 6. Relationship and ownership notes

| Entity group | Ownership | Key relationship rule |
|---|---|---|
| Profiles | User/platform identity | One profile per Auth user |
| Tenants | Platform registry | Tenant is a customer workspace |
| Memberships | Tenant-owned | Unique active membership per user/tenant |
| Roles and permissions | Platform catalogue; tenant custom roles require a later decision | Tenant roles cannot grant platform privileges |
| Leads and contacts | Explicitly scoped to founder business or tenant | Do not mix founder CRM and tenant CRM |
| Services | Explicit owner scope | Founder catalogue and tenant catalogue are distinct |
| Quotations/orders/projects | Tenant or founder-service scope, recorded explicitly | Cross-scope links are denied |
| Tasks and updates | Same scope as project | Staff assignment and visibility are separate |
| Files | Same owner scope as parent | Private by default; authorized access only |
| Invoices/payments | Same billing account/scope as invoice | Provider confirmation required |
| Tickets/messages | Same scope as ticket | Internal and customer-visible messages are distinct |
| Platform settings/content | Platform-owned | No customer write access by default |
| Demo catalogue | Platform-owned, curated | Publish only after documented quality review |

## 7. Cardinality and integrity requirements

- `profiles.auth_user_id` is unique and references the Auth identity.
- `tenant_memberships` has a unique constraint on `(tenant_id, user_id)` unless a documented historical-membership model requires a different design.
- `membership_roles` prevents duplicate role assignment for the same membership.
- Tenant-owned child rows use composite foreign keys such as `(tenant_id, project_id)` to ensure the parent belongs to the same tenant.
- A quotation may convert to at most one order unless a later approved business rule supports split orders.
- An invoice has one or more invoice items; payment attempts may be multiple.
- Audit records are append-only to ordinary application roles.
- Deletes use explicit `RESTRICT`, soft-delete, or controlled archival; no broad cascading deletion of financial/audit records.

## 8. Decisions still requiring Owner confirmation

1. Confirm one user may join multiple customer tenants (recommended: yes).
2. Confirm whether tenant Admins can create custom roles or only assign predefined roles.
3. Decide how founder-operated service records are represented: dedicated platform-business scope or a separately governed internal tenant. Do not implement either until selected.
4. Confirm whether customer contacts can be shared across multiple tenant workspaces (recommended: no by default).
5. Approve retention and deletion rules before collecting real customer data.
6. Select file-storage provider only when upload implementation is scheduled.

## 9. Acceptance checklist

- [ ] Every entity has an explicit platform / founder-business / tenant ownership classification.
- [ ] Every tenant-owned reference is tenant-consistent.
- [ ] The founder-operated service context is isolated from customer workspaces.
- [ ] Role assignment cannot escalate tenant permissions into platform privileges.
- [ ] Diagram and schema dictionary use matching entity names.
- [ ] Owner has reviewed and approved all open decisions.
