# BusinessOS — Row Level Security (RLS) Policy Matrix

**Version:** 1.0  
**Date:** 20 December 2026  
**Status:** Corrected planning policy — not deployed or tested  
**Supersedes:** Earlier RLS Matrix v0.1 where conflicting

> This is a policy design, not executable SQL. No table is secure merely because this document exists.

## 1. Mandatory enforcement rules

1. Enable RLS on every exposed application table.
2. Deny by default.
3. Derive identity only from the verified Supabase Auth session.
4. Never trust browser-supplied user ID, role, permission, `tenant_id` or `scope_id`.
5. Verify active tenant membership, permission and record scope for every tenant operation.
6. Founder-business authorization uses explicit founder-business assignment; it is not a customer tenant membership.
7. Platform role assignments are separate from tenant membership roles.
8. Tenant roles cannot grant platform privileges.
9. Staff assignment and customer-visible content are separate predicates.
10. `SELECT`, `INSERT`, `UPDATE`, `DELETE` are evaluated independently.
11. Sensitive writes run through trusted server-side workflows with audit.
12. Service-role credentials remain server-side and never enter browser bundles.
13. RLS helper functions must avoid privilege escalation, unsafe `search_path`, and recursive policy traps; security-definer use requires code review.
14. Storage access policies must enforce the same owner scope as metadata.
15. Do not grant broad access to Super Admin by default.

## 2. CRUD notation

- **A** = allow only when the exact scope, role permission, membership and assignment conditions below are satisfied.
- **C** = conditional; a named workflow or customer-visibility condition must also be true.
- **D** = deny direct operation.
- **S** = self-owned record only.
- **P** = published public record only.

Every `A` and `C` is conditional on server-derived identity and scope. No symbol means unrestricted access.

## 3. Actor definitions

1. Anonymous visitor.
2. Authenticated user with no active tenant membership.
3. Platform Owner.
4. Platform Super Admin.
5. Founder-business Owner.
6. Founder-business assigned staff.
7. Customer tenant Owner.
8. Customer tenant Admin.
9. Customer tenant Manager.
10. Customer tenant assigned staff (role-specific assignment).
11. Customer/member user.

## 4. CRUD policy matrix by actor and table group

Each cell is `SELECT / INSERT / UPDATE / DELETE`. `A` means allow with the required policy predicates; `C` means conditional workflow; `D` means deny. `P` means published-only SELECT. `S` means own record only.

| Actor | Public content | Profile | Tenant registry/membership | CRM & services | Quotes/orders | Projects/tasks/designs | Files | Finance | Support | Platform config/audit |
|---|---|---|---|---|---|---|---|---|---|---|
| Anonymous | P/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | P/D/D/D |
| Authenticated, no membership | P/D/D/D | S/D/S/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | P/D/D/D |
| Platform Owner | P/D/D/D | C/D/C/D | C/C/C/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | A/C/C/D |
| Platform Super Admin | P/D/D/D | C/D/C/D | C/C/C/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | D/D/D/D | C/C/C/D | A/C/C/D |
| Founder-business Owner | P/D/D/D | S/D/S/D | D/D/D/D | A/A/A/D | A/A/A/D | A/A/A/D | A/A/A/D | A/C/C/D | A/A/A/D | D/D/D/D |
| Founder-business assigned staff | P/D/D/D | S/D/S/D | D/D/D/D | C/C/C/D | C/C/C/D | C/C/C/D | C/C/C/D | C/C/C/D | C/C/C/D | D/D/D/D |
| Tenant Owner | P/D/D/D | S/D/S/D | A/C/A/C | A/A/A/D | A/A/A/D | A/A/A/D | A/A/A/D | A/C/C/D | A/A/A/D | D/D/D/D |
| Tenant Admin | P/D/D/D | S/D/S/D | A/C/A/C | A/A/A/D | A/A/A/D | A/A/A/D | A/A/A/D | C/C/C/D | A/A/A/D | D/D/D/D |
| Tenant Manager | P/D/D/D | S/D/S/D | C/D/C/D | C/C/C/D | C/C/C/D | A/C/A/D | C/C/C/D | C/D/D/D | C/C/C/D | D/D/D/D |
| Tenant assigned staff | P/D/D/D | S/D/S/D | D/D/D/D | C/C/C/D | C/C/C/D | C/C/C/D | C/C/C/D | C/D/D/D | C/C/C/D | D/D/D/D |
| Customer/member user | P/D/D/D | S/D/S/D | S/D/D/D | C/D/C/D | C/D/C/D | C/D/C/D | C/C/D/D | C/D/D/D | C/C/C/D | D/D/D/D |

### Interpretation requirements
- Platform Owner's platform authority does not imply routine access to tenant CRM, orders, projects, files or finance.
- Super Admin access to tenant content is denied unless an explicit support-access grant exists, with purpose, limited scope, expiry/revocation and audit.
- Founder-business Owner/staff operate only within founder-business scope.
- Tenant Owner/Admin/Manager/staff operate only in the tenant for which they have active membership and permission.
- Customer/member can read only records explicitly linked to their identity and marked customer-visible. Customer INSERT is limited to allowed workflows (e.g. support ticket, approval response, own upload).
- Delete is denied by default. Approved archival/retention workflows are server-side and audited.

## 5. Table-group specific conditions

| Table group | Required SELECT condition | Required INSERT condition | Required UPDATE condition | DELETE baseline |
|---|---|---|---|---|
| `profiles` | Self; limited member fields only with same-tenant member permission | Server-created on verified signup | Self-editable allowlisted fields; admin status changes via server | D |
| `tenants`, `business_scopes` | Member-safe tenant fields only; registry details platform-restricted | Server onboarding workflow | Tenant Owner/Admin with workspace permission; registry scope immutable | D |
| `tenant_memberships`, `invitations` | Own membership or member-management permission | Invite workflow; pending invite grants no access | Same-tenant member-management permission; revoke through workflow | D |
| roles/permissions/assignments | Only role catalogue appropriate to namespace | Owner/admin server workflow; tenant role must be predefined | Permission and namespace checks; audit | D |
| CRM and services | Same scope + atomic permission + assignment; contacts same scope | Scope derived server-side | Same scope + update permission | D |
| quotations/versions/items | Same scope; customer only own linked quote | Draft creation only; version issuance server workflow | Draft-only edit; issued version immutable | D |
| orders/projects/tasks | Same scope; staff assignment; customer-visible fields only | Same scope and create permission | Assignment/role permission and valid state transition | D |
| design reviews/revisions | Same project scope; visibility and assignment | Assigned designer or customer approval workflow | Review/approval state transition server-side | D |
| files metadata/storage | Same parent scope; explicit share/assignment | Upload authorization and validated metadata | Metadata/visibility update by permission | D; controlled object deletion only |
| invoices/items/payments/refunds | Same billing scope; customer status only | Invoice/refund/payment server workflow | Provider-verified reconciliation; no browser status edits | D |
| subscriptions/events | Same billing account; customer summary only | Verified provider event/server workflow | Server-side state transition | D |
| support tickets/messages | Same scope, assignment and visibility | Customer may create own ticket; staff reply when assigned | Assignment and state permissions | D |
| notifications | Recipient only | Trusted event workflow | Recipient may update read state | D |
| platform settings/content | Platform role/permission; public published content only | Platform content/settings workflow | Platform permission; publication requires review | D |
| integrations | Owner scope and metadata permission; no secret values | Server-side connection workflow | Authorized integration manager; secret references only | D |
| Experience Center | Published/quality-approved public items; curator sees drafts | Curator workflow | Curator/editor permission | D |
| audit/export records | Own authorized audit scope; export record visibility restricted | Trusted server event | Append-only | D |

## 6. Founder-business and tenant scope checks

For every business-owned record:
- Resolve `scope_id` through the constrained scope registry.
- For tenant scope, require active membership in the same `tenant_id`.
- For founder scope, require an explicit active founder-business assignment and permission.
- Confirm parent and child share the same `scope_id`; for tenant-owned records also confirm the same `tenant_id`.
- Reject mismatched scope even if the caller knows a valid UUID.
- Platform scope uses separate platform role assignment and policy path.

A generic `scope_id` without a valid FK and matching constraints is not an isolation boundary.

## 7. Required negative and positive tests

- [ ] Anonymous visitor can read only published public content.
- [ ] Authenticated user with no membership cannot read tenant records.
- [ ] Tenant A cannot read or modify Tenant B records, including by changing IDs in requests.
- [ ] Founder staff cannot access customer tenant without separate tenant membership.
- [ ] Customer tenant cannot access founder-business records.
- [ ] Platform Super Admin cannot browse tenant business content without explicit support grant.
- [ ] Tenant Admin cannot grant platform Owner or Super Admin.
- [ ] Revoked/suspended membership immediately loses authorization.
- [ ] Unassigned staff cannot access projects, tasks, files or tickets.
- [ ] Customer cannot read internal notes, staff-only files or internal messages.
- [ ] Customer can only access explicitly linked records and customer-visible fields.
- [ ] Payment state cannot be forged from browser input.
- [ ] Duplicate webhook delivery does not create duplicate payment events.
- [ ] Audit logs cannot be edited/deleted by ordinary roles.
- [ ] Guessed storage key does not grant file access.
- [ ] Cross-scope parent-child references are rejected by DB constraints.
- [ ] Unauthorized writes fail even if the UI is bypassed.
- [ ] Allowed-path tests cover each intended role/action, not only denial tests.

## 8. Implementation gate

No application table or storage bucket may be exposed until:
1. DDL and constraints are reviewed.
2. RLS is enabled.
3. SELECT/INSERT/UPDATE/DELETE policies are implemented independently.
4. Positive, negative and cross-tenant tests pass.
5. Server-side sensitive workflows are reviewed.
6. Audit behavior is verified.
7. Storage policies match database ownership.
8. Evidence is recorded in the Requirements Vault.

No claim of “secure”, “tenant-isolated”, “functional”, “tested” or “production-ready” is allowed before this evidence exists.
