# BusinessOS — Database Blueprint (Phase 0 Draft)

**Status:** Designed draft — owner review required.  
**Important:** This is a logical blueprint, not executable production SQL. No database has been created or tested.

## 1. Database principles
- PostgreSQL is the proposed relational database.
- Every business-owned record must be scoped to a tenant (`tenant_id`) where applicable.
- Platform-wide records and tenant-owned records must be clearly distinguished.
- Use UUID primary keys, UTC timestamps, explicit status fields, and foreign keys.
- Store money as integer minor units (for INR, paise) plus an ISO currency code; never use floating-point for money.
- Keep audit history for sensitive actions.
- Enforce access with server-side authorization and database Row Level Security (RLS), not frontend checks alone.
- Avoid storing secrets, full payment credentials, or unnecessary personal data.

## 2. Core identity and access entities
| Entity | Purpose | Key fields (logical) |
|---|---|---|
| users | Authenticated identity profile | id, display_name, email/phone reference, created_at |
| tenants | A customer business/workspace | id, name, status, created_at |
| tenant_memberships | Connects a user to a tenant | id, tenant_id, user_id, membership_status |
| roles | Named role definitions | id, scope, role_key, name |
| permissions | Atomic permission catalogue | id, permission_key, description |
| role_permissions | Permission mapping | role_id, permission_id |
| membership_roles | Roles assigned within a tenant | membership_id, role_id |
| platform_role_assignments | Owner / platform admin assignments | user_id, role_id, granted_by, granted_at |
| invitations | Invitations to join a tenant | id, tenant_id, invited_contact, role_id, expires_at, status |

**Rule:** A user may belong to multiple tenants. A role in one tenant must not automatically grant access in another tenant.

## 3. Business and work entities
| Entity | Purpose |
|---|---|
| customer_profiles | Customer contact and business relationship data |
| leads | Prospective customers and acquisition source |
| contacts | People associated with a lead/customer |
| services | Services offered by the founder's digital-services business or a tenant, with ownership scope explicit |
| quotations | Drafts and issued quotations |
| orders | Confirmed customer orders |
| projects | Delivery projects linked to the correct customer/tenant |
| project_tasks | Work items assigned to staff |
| project_updates | Customer-visible or internal progress updates, visibility explicit |
| design_reviews | Design submissions and approval/revision decisions |
| support_tickets | Customer support requests |
| ticket_messages | Messages with explicit visibility and author |
| files_metadata | File metadata and ownership; actual bytes stored in approved storage |
| notifications | In-app notification records and delivery state |
| audit_logs | Security and business action history |

## 4. Billing and payment entities
| Entity | Purpose |
|---|---|
| invoices | Amount due, currency, due date, status |
| invoice_items | Description, quantity, unit amount |
| payment_records | Provider reference, amount, currency, status, timestamps |
| subscriptions | Plan, billing interval, lifecycle status |
| subscription_events | Provider-confirmed lifecycle events |

Never store card numbers, CVV, UPI PINs, banking passwords, or payment-provider secret keys. A payment is successful only after trusted provider/server confirmation.

## 5. Tenant isolation model
For tenant-owned tables:
- Include a non-null `tenant_id` unless a documented exception applies.
- Use composite constraints where needed to prevent cross-tenant references.
- RLS policies must verify that the authenticated user has an active membership in the same tenant and the required permission.
- Validate tenant context on the server for every read/write.
- Never trust a `tenant_id` supplied by an untrusted browser without authorization checks.
- Test both allowed access and denied cross-tenant access before release.

Platform-owned records (for example, global configuration) must use a separate documented access policy. Owner and platform-admin access must be explicit, audited, and least-privilege.

## 6. Data lifecycle and privacy
- Define purpose, retention period, and deletion/export process for each personal-data category.
- Collect only data needed for a stated workflow.
- Restrict sensitive fields and avoid exposing internal notes to customers.
- Use soft deletion only where operational/legal retention requires it; document final purge rules.
- Keep file access private by default and use short-lived authorized access links where supported.
- Record consent and communication preferences when applicable.

## 7. Required indexes and constraints
- Index foreign keys and common lookup fields.
- Add tenant-aware indexes such as `(tenant_id, created_at)` for tenant lists.
- Add unique constraints only where business rules require them (for example, tenant slug).
- Use check constraints for valid amount ranges and status domains where appropriate.
- Define cascade/restrict behavior intentionally; avoid accidental deletion chains.

## 8. Required verification before implementation approval
- Entity relationship diagram reviewed.
- Tenant ownership documented for every table.
- RLS policy matrix written for every tenant-owned table.
- Cross-tenant negative tests specified.
- Backup, restore, retention, and export plan reviewed.
- Migration and rollback approach documented.

## 9. Open decisions
1. Confirm whether Supabase/PostgreSQL remains the preferred initial backend.
2. Confirm whether one user may belong to multiple customer tenants (recommended: yes).
3. Confirm file storage provider and retention policy before implementing uploads.
4. Confirm billing provider only when a real payment workflow is scheduled.
