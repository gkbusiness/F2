# BusinessOS — Role & Permission Matrix (Phase 0 Draft)

**Status:** Designed draft — owner review required.  
**Security rule:** This matrix is a starting policy. Actual enforcement must be server-side and backed by database policies. Hiding a button is not authorization.

## 1. Role boundaries
| Role | Scope | Primary responsibility |
|---|---|---|
| Owner | Platform-wide, highest business authority | Founder business direction, financial/business oversight, sensitive approvals |
| Super Admin | Platform-wide delegated authority | Platform governance and controlled administration |
| Admin | Explicitly assigned platform or tenant scope | Operational administration within granted scope |
| Manager | Assigned tenant/team scope | Team operations, workload and performance oversight |
| Sales Staff | Assigned leads/customers | Lead follow-up, proposals and sales workflow |
| Project Manager | Assigned projects/team scope | Project delivery, milestones and task coordination |
| Developer | Assigned technical work | Authorized development tasks and technical updates |
| Designer | Assigned design work | Design submissions and revisions |
| Support Staff | Assigned support queue | Customer support within ticket permissions |
| Finance Staff | Assigned finance scope | Invoices and payment reconciliation; no access to secrets |
| Customer | Own tenant and own customer records | Orders, projects, approvals, billing view and support |

## 2. Permission key catalogue
Use stable machine-readable keys. Examples:
- `platform.settings.read`, `platform.settings.update`
- `platform.users.invite`, `platform.users.manage`
- `tenant.members.read`, `tenant.members.invite`, `tenant.members.manage`
- `leads.read`, `leads.create`, `leads.update`, `leads.assign`
- `quotations.read`, `quotations.create`, `quotations.issue`
- `orders.read`, `orders.create`, `orders.update`
- `projects.read`, `projects.create`, `projects.update`, `projects.assign`
- `tasks.read_assigned`, `tasks.update_assigned`, `tasks.assign`
- `designs.submit`, `designs.review`, `designs.approve`
- `tickets.read_assigned`, `tickets.reply`, `tickets.manage`
- `invoices.read`, `invoices.create`, `payments.reconcile`
- `analytics.read`, `audit.read`, `data.export`
- `ai.use`, `integrations.manage`

## 3. High-level access matrix
Legend: **Own** = only records the user owns/is assigned; **Scope** = assigned tenant/team/project/queue; **Grant** = only if specifically granted; **No** = denied by default.

| Capability | Owner | Super Admin | Admin | Manager | Sales | PM | Developer | Designer | Support | Finance | Customer |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Platform governance | Full | Grant | No | No | No | No | No | No | No | No | No |
| Platform user administration | Full | Grant | Grant | No | No | No | No | No | No | No | No |
| Tenant member management | Grant | Grant | Grant | Grant | No | No | No | No | No | No | Own limited |
| Leads and sales pipeline | Full | Grant | Grant | Scope | Scope | No | No | No | No | No | No |
| Quotations | Full | Grant | Grant | Scope | Scope | Read if assigned | No | No | No | Read if granted | Own |
| Orders | Full | Grant | Grant | Scope | Scope | Scope | No | No | Scope support | Read if granted | Own |
| Projects and milestones | Full | Grant | Grant | Scope | Read if assigned | Scope | Assigned | Assigned | Read if needed | No | Own |
| Assigned tasks | Full | Grant | Grant | Scope | No | Scope | Own | Own | Own | No | No |
| Design review/approval | Full | Grant | Grant | Scope | No | Scope | Submit if assigned | Submit/revise | No | No | Own approval |
| Support tickets | Full | Grant | Grant | Scope | No | Scope | No | No | Scope | No | Own |
| Invoices and payment records | Full | Grant | Grant | Read if granted | No | No | No | No | No | Scope | Own read |
| Payment secrets/credentials | No routine access | No routine access | No | No | No | No | No | No | No | No | No |
| Audit logs | Full | Grant | Grant | Limited scope | No | Project scope if granted | No | No | Ticket scope if granted | Finance scope | No |
| Tenant data export | Grant + audit | Grant + audit | Grant + audit | No by default | No | No | No | No | No | Grant | Own data request |

## 4. Mandatory authorization rules
1. Deny by default; grant the minimum required permissions.
2. Separate platform scope from tenant scope.
3. Customer access is limited to their own tenant and explicitly linked records.
4. Staff access is limited to assigned work and approved supporting records.
5. Manager access does not imply access to platform-wide data.
6. Super Admin is not automatically the business Owner; Owner authority is a separate assignment.
7. Sensitive actions require audit events; selected high-impact actions may require Owner approval.
8. Finance access does not expose payment credentials or provider secrets.
9. Internal notes, staff discussions, and audit details are not customer-visible by default.
10. Permission changes must take effect server-side and be auditable.

## 5. Approval and escalation examples
- Refunds, exceptional discounts, plan changes, data exports, account suspension, and role escalation require explicit policy and audit trail.
- Define monetary thresholds only after the Owner approves the business model.
- No staff member may approve their own high-impact request where separation of duties is required.

## 6. Tests required before release
- Customer A cannot read or modify Customer B's records.
- Staff cannot access unassigned projects or tickets.
- A Manager cannot access platform governance without a separate grant.
- A tenant Admin cannot grant themselves Owner or Super Admin.
- Revoked memberships and permissions stop working promptly.
- Internal notes and private files remain inaccessible to customers.
- Every denied and sensitive action is logged according to the audit policy.

## 7. Open decisions
1. Which actions require Owner approval?
2. Can tenant Admins create custom roles, or only assign predefined roles?
3. Which staff roles can see customer contact details?
4. What are the approval thresholds for discounts/refunds/data exports?
