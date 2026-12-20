# BusinessOS — Table-Level RLS Design Baseline

**Version:** 1.0  
**Status:** Planning only; no SQL deployed and no RLS tests executed.

## Mandatory predicate order

For every operation, resolve the authenticated user from the verified Supabase session; resolve the record's owner scope from database-controlled relationships; verify active membership or founder-business assignment; verify the exact atomic permission; verify record assignment and customer visibility where applicable. Never trust browser-supplied role, permission, scope or tenant IDs.

## CRUD baseline by table family

Legend: **A** = conditional allow; **C** = named trusted workflow; **S** = self only; **P** = published-only; **D** = deny direct operation. All allows require server-derived identity and scope.

| Table(s) | SELECT | INSERT | UPDATE | DELETE | Additional predicate |
|---|---|---|---|---|---|
| founder_businesses, business_scopes | Platform registry only | C | C | D | Founder-business Owner assignment; immutable owner/scope type |
| tenants | Member-safe fields | C | C | D | Active tenant membership; onboarding workflow |
| profiles | S / limited same-tenant member fields | C | S / allowlist | D | Auth user binding; no password fields |
| tenant_memberships | Own or member-management permission | C | C | D | Same tenant; invite acceptance/revocation workflow |
| platform_roles, platform_role_assignments | Platform role | C | C | D | Platform Owner-controlled; no tenant escalation |
| tenant_roles, membership_roles | Same-tenant catalogue/assignment | C | C | D | Predefined roles; assignment within membership |
| permissions, role_permissions | Restricted catalogue | C | C | D | Role namespace consistency; audited grants |
| invitations | Inviter/recipient scoped | C | C | D | Hashed token, expiry, pending invite grants no access |
| audit_logs | Authorized audit scope | C | D | D | Trusted append-only writer; redacted metadata |
| customer_profiles, leads, contacts | Same scope + permission | C | C | D | Parent and child same scope; staff assignment |
| services, service_categories | Same business scope | C | C | D | Scope-bound catalogue; category relationship |
| quotations, quotation_versions, quotation_items | Same scope; customer own quote | C | C only draft | D | Issue/approval workflow; issued versions immutable |
| orders | Same scope | C | C | D | Valid quote conversion and state transition |
| projects, milestones, tasks, updates | Same scope; assignment/visibility | C | C | D | Customer-visible vs internal; assigned staff |
| design_reviews, design_revisions | Same project scope | C | C via workflow | D | Customer decision and review audit |
| files_metadata | Same parent scope + visibility | C | C | D | Metadata parent ownership; storage policy mirrors RLS |
| invoices, invoice_items | Same billing scope; customer summary | C | C only draft | D | Issued invoice immutable; server totals |
| payment_records, refund_records | Same billing scope; customer status only | C | C via reconciliation | D | Provider verification, idempotency, refund authorization |
| subscriptions, subscription_events | Billing scope; customer summary | C | C via trusted event | D | Provider selection deferred; verified transitions |
| support_tickets, ticket_messages | Scope + assignment + visibility | C | C | D | Customer may create own ticket; internal notes hidden |
| notifications | Recipient only | C | S read-state only | D | Trusted event creation |
| platform_settings, versions | Platform permission / public safe fields | C | C | D | Versioned, audited settings workflow |
| content_pages, versions | P / curator drafts | C | C | D | Review/publish gate; immutable versions |
| integration_connections, events | Owner scope; metadata only | C | C | D | Secret values never returned to client |
| demo_entries, versions, tags, links, reviews | P / curator drafts | C | C | D | Quality review before public publication |

## Actor boundary rules

- Platform Owner and Super Admin do not receive blanket access to tenant CRM, projects, files or finance.
- Super Admin support access, if later designed, must be explicit, purpose-bound, least-privilege, time-limited, revocable and audited.
- Founder-business Owner/staff require explicit founder-business assignment; they do not inherit customer tenant access.
- Tenant roles work only within active tenant memberships.
- Tenant Admin cannot assign platform roles or create custom roles at launch.
- Customer/member access is limited to records linked to that identity and customer-visible fields.
- Staff access is additionally limited by role permission and task/project/ticket assignment.

## Required verification tests

- Tenant A cannot read/write Tenant B records by changing IDs.
- Founder-business actors cannot read customer tenant records and vice versa.
- Suspended/revoked membership immediately loses access.
- Pending invitations confer zero access.
- Unassigned staff cannot read assigned-work resources.
- Customer cannot read internal notes, messages or private files.
- Browser-forged payment/refund state is rejected.
- Duplicate provider event does not duplicate financial state.
- Ordinary roles cannot update/delete audit rows or issued invoices.
- Guessed storage object key grants no access.
- Each intended allow path has a positive test; denial-only tests are insufficient.

## Implementation gate

Before exposing any table: review DDL; enable RLS; implement independent SELECT/INSERT/UPDATE/DELETE policies; test with real role fixtures; review security-definer helpers and search_path; align Storage policies; record test evidence. This document is a design baseline, not SQL and not proof of security.
