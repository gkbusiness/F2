# BusinessOS — Role & Atomic Permission Matrix

**Version:** 1.0  
**Date:** 20 December 2026  
**Status:** Corrected planning baseline — not implemented authorization  
**Supersedes:** Earlier Permission Matrix draft where conflicting

> This is an authorization design. Hiding a UI control is not security. Enforcement must be server-side and in database policies.

## 1. Separate role namespaces

### Platform roles
- **Platform Owner:** ultimate authority for the platform and founder-business governance; sensitive actions remain audited.
- **Super Admin:** delegated platform operations only. Not automatically the Owner and no blanket access to customer business content.

### Founder-business roles
- **Founder Business Owner:** manages the founder-operated digital-services business.
- **Founder Business Staff:** receives explicit assignment and minimum permissions within founder-business scope only.

### Tenant roles
- **Tenant Owner:** authority within their own customer workspace.
- **Tenant Admin:** tenant administration within approved permissions; cannot grant platform privileges.
- **Manager:** assigned tenant/team operations and oversight.
- **Sales Staff:** assigned leads, customers and quotation work.
- **Project Manager:** assigned projects, milestones and tasks.
- **Developer:** assigned technical work and project updates.
- **Designer:** assigned design submissions and revisions.
- **Support Staff:** assigned support queue/tickets.
- **Finance Staff:** assigned invoice/payment reconciliation tasks; no provider secrets.
- **Customer:** own linked records, customer-visible project data, approvals, billing view and support.

A user may hold multiple tenant memberships, each with its own tenant role. Founder-business assignment is separate. Platform roles are never inferred from tenant roles.

## 2. Permission key rules

- Use stable, atomic, machine-readable keys.
- Separate read, create, update, assign, issue, approve, export and delete actions.
- Every permission grant is scoped to platform, founder-business or one tenant.
- Assignment restrictions are additional predicates, not substitute permission keys.
- Sensitive operations use trusted server workflows and audit.
- No role receives broad `Full` or vague `Grant` authority.
- Destructive deletes are denied by default; archival/retention workflows are separate.
- Custom tenant role creation is deferred (DEC-023).

## 3. Atomic permission catalogue

### Platform and identity
- `platform.settings.read`
- `platform.settings.update`
- `platform.users.read`
- `platform.users.invite`
- `platform.users.suspend`
- `platform.roles.read`
- `platform.roles.assign`
- `platform.audit.read`
- `platform.content.read`
- `platform.content.create`
- `platform.content.update`
- `platform.content.publish`
- `platform.integrations.manage`
- `platform.billing.manage`
- `platform.support_access.request`
- `platform.support_access.approve`

### Tenant membership and workspace
- `tenant.workspace.read`
- `tenant.workspace.update`
- `tenant.members.read`
- `tenant.members.invite`
- `tenant.members.update`
- `tenant.members.remove`
- `tenant.roles.read`
- `tenant.roles.assign`
- `tenant.audit.read`
- `tenant.data.export.request`
- `tenant.data.export.approve`

### CRM and sales
- `crm.leads.read`
- `crm.leads.create`
- `crm.leads.update`
- `crm.leads.assign`
- `crm.contacts.read`
- `crm.contacts.create`
- `crm.contacts.update`
- `crm.services.read`
- `crm.services.create`
- `crm.services.update`
- `sales.quotations.read`
- `sales.quotations.create`
- `sales.quotations.update_draft`
- `sales.quotations.issue`
- `sales.quotations.approve`
- `sales.orders.read`
- `sales.orders.create`
- `sales.orders.update`

### Delivery
- `delivery.projects.read`
- `delivery.projects.create`
- `delivery.projects.update`
- `delivery.projects.assign`
- `delivery.tasks.read_assigned`
- `delivery.tasks.create`
- `delivery.tasks.update_assigned`
- `delivery.tasks.assign`
- `delivery.updates.create`
- `delivery.designs.submit`
- `delivery.designs.review`
- `delivery.designs.approve`
- `delivery.files.read_shared`
- `delivery.files.upload_assigned`
- `delivery.files.share_customer`

### Support
- `support.tickets.read_assigned`
- `support.tickets.create`
- `support.tickets.assign`
- `support.tickets.update_assigned`
- `support.messages.reply`
- `support.messages.read_internal`

### Finance and sensitive workflows
- `finance.invoices.read`
- `finance.invoices.create`
- `finance.invoices.update_draft`
- `finance.payments.read_status`
- `finance.payments.reconcile`
- `finance.refunds.request`
- `finance.refunds.approve`
- `finance.subscriptions.read`
- `finance.subscriptions.manage`
- `data.export.execute`
- `accounts.suspend`
- `audit.read`
- `analytics.read`
- `ai.use`
- `integrations.read_metadata`
- `integrations.manage`

No permission key authorizes reading provider secret values, passwords, CVV, UPI PIN or bank credentials.

## 4. Role baseline

Legend: `R` read; `C` create; `U` update; `A` assign/manage within scope; `P` approve; `X` execute sensitive server workflow; `—` denied by default. All entries are further constrained by scope, assignment, visibility and audit rules.

| Role | Platform governance | Founder operations | Tenant admin | CRM/sales | Delivery | Support | Finance | Audit/export |
|---|---|---|---|---|---|---|---|---|
| Platform Owner | R/C/U/A/P | Only via explicit founder-business authority | — unless separately a tenant member | — unless founder scope | — unless founder scope | — unless explicit scope | — unless founder scope | Platform audit; approve platform exports |
| Super Admin | R/U only assigned platform functions | — | — | — | — | Explicit approved support access only | — | Platform audit as granted; no blanket tenant export |
| Founder Business Owner | — | R/C/U/A/P | — | R/C/U/A in founder scope | R/C/U/A in founder scope | R/C/U/A in founder scope | R/C/U/P within founder scope | Founder-scope audit/export |
| Founder Business Staff | — | Assigned only | — | Permission + assignment | Permission + assignment | Permission + assignment | Only if assigned | No default audit/export |
| Tenant Owner | — | — | R/C/U/A within own tenant | R/C/U/A own tenant | R/C/U/A own tenant | R/C/U/A own tenant | R/C/U/P own tenant | Own-tenant audit/export request; sensitive execution policy |
| Tenant Admin | — | — | R/C/U/A within own tenant | R/C/U as granted | R/C/U as granted | R/C/U as granted | R only if granted | No automatic audit/export |
| Manager | — | — | Team/member read only if granted | R/U assigned team | R/C/U/A assigned team | R/U assigned queue if granted | R only if granted | No default |
| Sales Staff | — | — | — | R/C/U assigned leads; quotation draft/issue only if granted | R only linked delivery context | — | — | — |
| Project Manager | — | — | — | R only linked records if granted | R/C/U/A assigned projects | R only linked tickets if granted | — | — |
| Developer | — | — | — | — | R/U assigned technical tasks; upload assigned files | — | — | — |
| Designer | — | — | — | — | R; submit/revise assigned designs | — | — | — |
| Support Staff | — | — | — | — | R only customer-visible context if assigned | R/C/U assigned tickets; internal message permission | — | — |
| Finance Staff | — | — | — | — | — | — | R invoices/payment status; reconcile assigned records; refund request only | No provider secrets; audit only if separately granted |
| Customer | — | — | Own profile/membership view only | Own explicitly shared quotation/service info | Own project; customer-visible updates; own design decision | Own tickets/messages | Own invoice/payment status | Own data export request only |

## 5. Sensitive action separation

The following must use a trusted server-side workflow, validate scope and record state, create audit evidence, and apply separation of duties where applicable:
- role assignment, member removal and account suspension;
- support access to customer content;
- quotation issue/approval and exceptional discounts;
- payment reconciliation and refund approval;
- subscription/plan changes;
- data export;
- integration secret rotation;
- platform settings and publication.

The same person must not approve their own high-impact request where separation of duties is required. Exact monetary thresholds remain deferred until the business model is approved.

## 6. Permission mapping and status

Before implementation, add a role-to-permission join table with:
- role namespace (`platform` or `tenant`);
- role key;
- atomic permission key;
- allowed scope;
- assignment predicate;
- approval requirement;
- audit event;
- grant/revoke actor and timestamp.

All role-to-permission mappings remain **Designed** until independently reviewed and tested. Do not seed production permissions from this document without a migration review.

## 7. Required tests

- Tenant role cannot create or assign platform Owner/Super Admin.
- Super Admin cannot browse tenant business content without explicit approved support access.
- Founder staff cannot enter a customer tenant without separate tenant membership.
- A user in Tenant A cannot read Tenant B records.
- Assigned staff cannot access unassigned records.
- Customer cannot read internal messages/files.
- Finance staff cannot read payment provider secrets.
- Revoked role/membership stops authorizing requests.
- Sensitive actions create audit records and enforce separation of duties.
