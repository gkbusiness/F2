# BusinessOS — Row Level Security Policy Matrix (Phase 0)

**Status:** Designed draft — Owner/security review required  
**Version:** 0.1  
**Date:** 20 December 2026

> This document defines intended authorization behavior. It contains no executable policies. Actual RLS must be implemented and tested in PostgreSQL/Supabase before any feature is called secure or functional.

## 1. Global rules

1. Enable RLS on every exposed application table.
2. Deny access by default.
3. Never trust a browser-supplied `tenant_id`, `scope_id`, role, or permission.
4. Derive identity from the verified authenticated session.
5. Verify active membership and permission for the same tenant on every tenant-scoped operation.
6. Platform permissions and tenant permissions are separate namespaces and assignment paths.
7. A tenant role can never grant Owner, Super Admin, or platform-wide access.
8. Staff access is assignment-scoped unless a separately approved team permission applies.
9. Customer-visible content must be explicitly marked; internal notes are private by default.
10. Sensitive writes use server-side functions and audit records.
11. Service-role credentials remain server-side and are never exposed to the browser.
12. Policies must cover `SELECT`, `INSERT`, `UPDATE`, and `DELETE` independently; do not assume read access implies write access.

## 2. Scope vocabulary

| Scope | Meaning | Example |
|---|---|---|
| `platform` | Global BusinessOS configuration and curated content | Platform settings, permission catalogue |
| `founder_business` | Founder-operated digital-services business | Founder CRM, own service orders, staff delivery |
| `tenant` | Customer-operated business workspace | Customer CRM, its team, its orders |

The physical schema must enforce these scopes. A string field alone is not an authorization boundary.

## 3. Table policy matrix

Legend: **Self** = own user record; **Member** = active member of same tenant; **Assigned** = explicitly assigned record; **Permission** = required permission in same scope; **Server** = privileged server-side operation only; **Public** = approved published data only; **Deny** = no direct access.

| Table / group | Anonymous visitor | Customer | Tenant Admin / Manager | Assigned staff | Platform Owner / Super Admin |
|---|---|---|---|---|---|
| `profiles` | Deny | Self | Self; limited member profile fields by permission | Self; limited assigned context | Permission + audit; no routine secret access |
| `tenants` | Public-safe fields only if published | Member read | Member read/update by permission | Member read if assigned | Platform permission + audit |
| `tenant_memberships` | Deny | Own membership read | Manage same tenant by permission | Deny by default | Platform support grant + audit |
| `roles`, `permissions` | Deny | Deny | Assign approved tenant roles only | Deny | Platform governance permission |
| `membership_roles` | Deny | Own role summary only | Manage same tenant by permission | Deny | Platform governance permission + audit |
| `platform_role_assignments` | Deny | Deny | Deny | Deny | Owner-controlled server workflow + audit |
| `invitations` | Deny | Own invite acceptance workflow only | Manage same tenant by permission | Deny | Audited support workflow |
| CRM (`leads`, `contacts`) | Deny | Own explicitly shared record only | Same tenant by permission | Assigned records only | Founder-business records by platform permission; tenant support only by explicit grant |
| `services` | Published public catalogue only | Read tenant-published services | Manage own tenant catalogue by permission | Read if needed | Manage founder catalogue/platform catalogue by permission |
| `quotations`, `quotation_versions`, `quotation_items` | Deny | Own linked quotation read/decision | Same tenant by permission | Assigned read/update as allowed | Founder-business scope or explicit audited support grant |
| `orders` | Deny | Own linked orders read | Same tenant by permission | Assigned project/order context only | Founder-business scope or explicit audited support grant |
| `projects`, milestones, tasks, updates | Deny | Own project; customer-visible fields only | Same tenant by permission | Assigned project/task only | Founder-business scope or explicit audited support grant |
| `design_reviews`, revisions | Deny | Own project review and decision | Same tenant by permission | Assigned submit/revise/review permission | Explicit audited scope |
| `files_metadata` | Deny | Own files explicitly shared | Same tenant by permission | Assigned file access only | Explicit audited support; signed access handled server-side |
| `invoices`, `invoice_items` | Deny | Own invoice read | Same tenant by finance permission | Finance scope only | Founder-business finance scope or explicit audited grant |
| `payment_records`, `refund_records` | Deny | Own payment status only | Read by finance permission; no provider secrets | Finance permission only | Audited finance operation; no secret disclosure |
| `subscriptions`, `subscription_events` | Deny | Own subscription summary | Same tenant billing permission | Finance scope only | Platform billing administration by permission |
| `support_tickets`, `ticket_messages` | Deny | Own ticket; customer-visible messages | Same tenant by permission | Assigned queue/ticket only | Explicit audited support scope |
| `notifications` | Deny | Own notifications | Own notifications | Own notifications | Own notifications; admin inspection only if explicitly approved |
| `audit_logs` | Deny | Deny | Limited same-tenant audit permission | Deny by default | Dedicated audit permission; sensitive access itself audited |
| `platform_settings` | Deny | Deny | Deny | Deny | Platform settings permission; sensitive updates server-side |
| `content_pages`, versions | Published public pages only | Public read | Deny unless content role is explicitly granted | Deny unless assigned | Platform content permission |
| `integration_connections` | Deny | Deny | Own tenant metadata only if permitted; never secret values | Deny | Platform/tenant integration permission; secret reference only |
| `integration_events` | Deny | Deny | Own tenant operational summary if permitted | Deny | Integration operations permission |
| Experience Center tables | Published, quality-approved entries only | Published read | Published read | Deny by default | Curator/editor permission; publication requires quality gate |

## 4. Required policy patterns

### Tenant membership check

For every tenant-owned row, authorization must verify:
- authenticated user ID from the trusted session;
- active membership in the row's tenant;
- required permission for the requested action;
- any assignment constraint for staff;
- matching tenant ID on every referenced parent row.

### Platform role check

Platform access must use a separate assignment table and separate permission checks. A tenant Admin must never gain platform access by changing a browser payload or tenant role.

### Customer visibility

Customer queries must filter to explicitly customer-visible records. Internal project updates, internal ticket messages, staff-only files, private audit details, and internal notes are denied.

### Privileged operations

Payment verification, refunds, role escalation, exports, account suspension, global settings, and integration secret operations must run through trusted server-side workflows with validation and audit logging.

## 5. Negative security tests required

- [ ] Customer A cannot read Customer B's tenant, leads, contacts, orders, invoices, files, projects, or tickets.
- [ ] Changing `tenant_id` in a request does not grant access to another tenant.
- [ ] A revoked or suspended membership immediately loses access.
- [ ] Tenant Admin cannot grant themselves platform Owner or Super Admin.
- [ ] Staff cannot access unassigned tasks, projects, or support tickets.
- [ ] Customer cannot read internal notes or private staff messages.
- [ ] Anonymous users cannot read unpublished content or private records.
- [ ] A guessed file storage key does not grant file access.
- [ ] A forged payment status from the browser cannot mark an invoice paid.
- [ ] Duplicate webhook delivery does not create duplicate payment events.
- [ ] Audit logs cannot be edited or deleted by ordinary tenant roles.
- [ ] Platform and founder-business records cannot leak into tenant queries.
- [ ] Unauthorized writes are denied even when the UI control is hidden or bypassed.

## 6. Implementation gate

No table may be exposed to the application until:
1. RLS is enabled.
2. Policies for each operation are written.
3. Allowed-path tests pass.
4. Denied-path tests pass.
5. Cross-tenant tests pass.
6. Sensitive operations are audited.
7. Policy review is recorded.

No claim of “secure”, “tenant-isolated”, or “production-ready” is permitted before evidence exists.
