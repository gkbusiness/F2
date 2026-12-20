# BusinessOS — Governed Role / Permission Assignment Baseline

**Version:** 1.0  
**Status:** Planning only. Atomic permission catalogue exists in `BUSINESSOS_PERMISSION_MATRIX.md`; the role-to-key assignment and enforcement are not yet implemented or tested.

## Assignment rules

1. Platform roles and tenant roles are separate namespaces and separate assignment paths.
2. Tenant roles are predefined and governed at launch (DEC-023); custom tenant roles are deferred.
3. Founder-business access is an explicit founder-business assignment, not a tenant membership.
4. Grants are least-privilege and scoped to the actor's own authority; no self-escalation.
5. High-risk grants, support access, finance approvals and permission changes require trusted server workflows and audit.
6. Revocation/suspension must invalidate access promptly.
7. “Full access” is not an executable permission. Expand it into atomic keys and scope predicates before implementation.

## Role-to-permission family baseline

| Role | Allowed permission families (always scope-bound) | Explicit exclusions / controls |
|---|---|---|
| Platform Owner | platform settings/users/roles/audit/content/integrations/billing governance; support-access approval | No routine tenant business-data browsing; all sensitive actions audited |
| Platform Super Admin | delegated platform operations, platform content/settings, platform audit as assigned | No blanket tenant data access; cannot override Owner governance or self-grant |
| Founder-business Owner | founder-business CRM, services, sales, delivery, support, finance, analytics, staff assignment | Founder scope only; platform role catalogue inaccessible |
| Founder-business Staff | Only assigned CRM/sales/delivery/support tasks with explicit atomic grants | No finance approval, role administration or unrelated customer tenant access |
| Tenant Owner | Own tenant workspace, members, predefined tenant role assignment, CRM, sales, delivery, support, finance workflows | Own tenant only; no platform roles; high-risk finance actions separated |
| Tenant Admin | Workspace settings/members, CRM, sales, delivery and support administration | No platform controls; finance sensitive actions restricted |
| Tenant Manager | Assigned operational oversight, projects, tasks, permitted CRM/sales/support | No platform controls; no unrestricted finance, role or export approvals |
| Sales Staff | Leads/contacts/quotes/orders assigned to own tenant or founder scope | No finance reconciliation/refund approval; no cross-scope search |
| Project Manager | Assigned projects, milestones, tasks, team assignment and customer-visible updates | No platform controls; no finance or unrelated CRM access |
| Developer | Assigned technical project tasks and authorized files/integration metadata | No secret disclosure, finance access or production privilege by default |
| Designer | Assigned design reviews/revisions and approved file workflows | No billing, role administration or unrelated customer records |
| Support Staff | Assigned tickets, approved customer messages and limited customer context | Internal notes remain role-restricted; no finance or platform role grants |
| Finance Staff | Scoped invoices, payment status/reconciliation and refund workflow according to separation of duties | Cannot approve own refund request; no unrelated CRM/files or platform admin |

## Atomic catalogue mapping expectations

Use only exact keys defined in `BUSINESSOS_PERMISSION_MATRIX.md`. Families below are shorthand for mapping work, not new grant strings:

- Platform governance: `platform.settings.*`, `platform.users.*`, `platform.roles.*`, `platform.audit.read`, `platform.content.*`, `platform.integrations.manage`, `platform.billing.manage`.
- Workspace administration: `tenant.workspace.*`, `tenant.members.*`, `tenant.roles.*`, `tenant.audit.read`, `tenant.data.export.*`.
- CRM: `crm.leads.*`, `crm.contacts.*`, `crm.services.*`.
- Sales: `sales.quotations.*`, `sales.orders.*`.
- Delivery: `delivery.projects.*`, `delivery.tasks.*`, `delivery.updates.*`, `delivery.designs.*`, `delivery.files.*`.
- Support: `support.tickets.*`, `support.messages.*`.
- Finance: `finance.invoices.*`, `finance.payments.*`, `finance.refunds.*`, `finance.subscriptions.*`.
- Cross-cutting: `data.export.execute`, `accounts.suspend`, `audit.read`, `analytics.read`, `ai.use`, `integrations.read_metadata`, `integrations.manage`.

Before implementation, create an explicit role × atomic-key matrix with allow/deny/conditional, scope, approval requirement, separation-of-duties rule and test ID for every key. Do not infer that a whole family is granted simply because one action is listed.

## Unresolved assignment decisions

- Confirm exact permission-key coverage against every one of the 13 roles.
- Define grant/revoke authority per role and prevent privilege escalation.
- Define support-access request/approval/expiry/revocation lifecycle.
- Define export approval and audit visibility.
- Define finance separation of duties, especially refund request vs approval.
- Specify founder-business staff assignment source and lifecycle.

**This baseline is not an authorization implementation.**
