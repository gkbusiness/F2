# BusinessOS — Database Blueprint (Phase 0 Aligned Draft)

**Version:** 1.1  
**Date:** 20 December 2026  
**Status:** Updated planning draft; detailed technical verification remains required.  
**Important:** This is a logical blueprint, not executable production SQL. No database has been created or tested.

## 1. Approved technology and modelling decisions

- PostgreSQL is the approved database baseline (DEC-005).
- Supabase is the approved initial backend platform (DEC-005).
- A user may belong to multiple customer tenants, with separate membership status and permissions in each tenant (DEC-009).
- The founder-operated service business is a separate logical `founder_business` scope, distinct from platform-wide records and customer tenants (DEC-022).
- Initial tenant roles are predefined and governed; custom tenant role creation is deferred (DEC-023).
- Contacts are isolated by workspace/scope by default; no automatic cross-tenant or founder-to-tenant sharing (DEC-024).
- The physical schema strategy for founder-business and tenant scopes remains a technical design decision. The corrected ERD recommends a constrained `business_scopes` registry, but this must be validated before production SQL.

## 2. Identity and authorization entities

| Entity | Purpose | Key logical fields / rules |
|---|---|---|
| Supabase Auth `auth.users` | Authoritative authenticated identity | Auth user UUID; no duplicate password store |
| `profiles` | Application profile | id, auth_user_id, display_name, locale, account_status |
| `tenants` | Customer business/workspace | id, name, slug, status, created_at |
| `founder_businesses` | Founder-operated business registry | id, display name/legal metadata, status |
| `business_scopes` | Constrained owner-scope registry | id, scope_type, tenant_id or founder_business_id, status |
| `tenant_memberships` | Connects user to tenant | id, tenant_id, user_id, status; unique active membership rule |
| `platform_roles` / assignments | Platform-level permissions | Separate from tenant role assignments |
| `tenant_roles` | Predefined tenant role catalogue | Governed system roles; custom roles deferred |
| `permissions` | Atomic permission catalogue | permission_key, description, permission_scope |
| `role_permissions` | Role-to-permission mapping | Role namespace must match |
| `membership_roles` | Roles within a tenant membership | membership_id, tenant_role_id, granted_by, granted_at |
| `invitations` | Workspace invitations | One-time token hash, expiry, status; pending invite grants no access |

A tenant role never grants platform privileges. Founder-business staff require explicit founder-business assignment and cannot gain tenant access from that assignment.

## 3. Business and work entities

| Entity | Purpose | Ownership rule |
|---|---|---|
| `customer_profiles` | Customer contact/business relationship data | Explicit business scope; no cross-scope sharing by default |
| `leads` | Prospective customers and acquisition source | Founder-business or tenant scope as explicitly selected |
| `contacts` | People associated with a lead/customer | Same scope as owning business record |
| `services` / `service_categories` | Service catalogue | Explicit platform, founder-business or tenant ownership |
| `quotations` / versions / items | Draft and issued quotations | Same business scope as issuer/customer relationship |
| `orders` | Confirmed orders | Same scope and validated customer reference |
| `projects` / tasks / milestones / updates | Delivery work | Same scope; customer-visible and internal visibility separated |
| `design_reviews` / revisions | Design approval and revision history | Same scope as project |
| `support_tickets` / messages | Customer support | Same scope; message visibility explicit |
| `files_metadata` | File metadata and ownership | Parent scope enforced; actual bytes in private storage |
| `notifications` | In-app notification records | Recipient-owned; optional scope reference validated |
| `audit_logs` | Security and business action history | Explicit platform/business scope; append-only to ordinary roles |

## 4. Billing and payment entities

| Entity | Purpose |
|---|---|
| `invoices` / `invoice_items` | Amount due, currency, due date, status and line items |
| `payment_records` | Provider reference, amount, currency, status and timestamps |
| `refund_records` | Refund request and verified provider outcome |
| `subscriptions` / `subscription_events` | Plan, billing interval, lifecycle and provider-confirmed events |

Payment provider selection is deferred (DEC-021). Never store card numbers, CVV, UPI PINs, banking passwords, or payment-provider secret keys. A payment is successful only after trusted provider/server confirmation.

## 5. Scope and tenant-isolation rules

- Platform-owned records use explicit platform ownership and policy.
- Founder-business records use the founder-business scope and explicit founder-business actor assignment.
- Customer tenant records use a tenant scope and active tenant membership.
- For tenant-owned high-risk tables, carry `tenant_id` directly where appropriate and enforce a composite relationship proving that the `scope_id` belongs to the same tenant.
- A free-form `(scope_type, scope_id)` pair without a real FK is not acceptable.
- RLS must derive identity from the verified session and check membership, permission, assignment, scope and visibility.
- Never trust a browser-supplied `tenant_id`, `scope_id`, user ID or role without server-side verification.
- Super Admin does not receive blanket access to tenant business content by default.
- Cross-scope references must be rejected by database constraints, not only frontend checks.

## 6. Data lifecycle and privacy

- Define purpose, retention period and deletion/export process for each personal-data category.
- Exact retention periods remain TBD pending legal, operational and provider verification (DEC-011).
- Minimize personal data and avoid cross-scope contact sharing by default (DEC-024).
- Use soft deletion only where a documented legal/operational retention rule requires it.
- Keep file access private by default and use short-lived authorized access links where supported.
- Record consent and communication preferences when applicable.

## 7. Required indexes and constraints

- Index foreign keys and common lookup fields.
- Add tenant-aware indexes such as `(tenant_id, created_at)` for tenant lists.
- Add unique constraints only where business rules require them.
- Use check constraints for valid amount ranges and status domains.
- Define cascade/restrict behavior intentionally; avoid accidental deletion chains.
- Define composite uniqueness and foreign-key relationships that prevent cross-tenant and cross-scope references.

## 8. Required verification before implementation

- Reconcile this blueprint with `BUSINESSOS_DATABASE_ERD.md`, `BUSINESSOS_DATABASE_SCHEMA_DICTIONARY.md`, `BUSINESSOS_PERMISSION_MATRIX.md`, `BUSINESSOS_RLS_POLICY_MATRIX.md` and `BUSINESSOS_ERD_SCHEMA_CROSSWALK.md`.
- Finalize physical scope registry constraints and tenant-aware composite foreign keys.
- Specify positive and negative RLS tests for every exposed table.
- Verify Supabase plan-specific backup, restore, logging and storage capabilities before selecting operational details (DEC-012, DEC-015).
- Define retention schedule only after legal/provider verification (DEC-011).
- Do not create production SQL until these reviews are complete.
