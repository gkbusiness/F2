# BusinessOS — Role × Atomic Permission Assignment Matrix

**Version:** 1.0  
**Status:** Proposed least-privilege planning baseline; not seeded, implemented or tested.  
**Source:** `BUSINESSOS_PERMISSION_MATRIX.md`, DEC-022/023/024 and the 13-role baseline.

## Legend and enforcement

- **P** = proposed grant for that role, only within its own platform/founder/tenant scope.
- **C** = conditional grant; requires explicit assignment, linked record, approval or delegated authority.
- **—** = deny by default.
- This matrix is a design proposal. A grant never bypasses scope, membership, assignment, visibility, server validation, audit or separation of duties.
- Platform Owner, Super Admin, Founder Business Owner, Founder Business Staff, tenant roles and Customer remain separate namespaces.
- Super Admin does not receive general tenant business-data access.
- The matrix deliberately does not grant access to passwords, provider secret values, CVV, UPI PIN or bank credentials.

## Platform and identity permissions

| Atomic permission key | Platform Owner | Super Admin | Founder Owner | Founder Staff | Tenant Owner | Tenant Admin | Manager | Sales Staff | Project Manager | Developer | Designer | Support Staff | Finance Staff | Customer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| platform.settings.read | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.settings.update | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.users.read | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.users.invite | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.users.suspend | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.roles.read | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.roles.assign | P | — | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.audit.read | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.content.read | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.content.create | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.content.update | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.content.publish | P | C | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.integrations.manage | P | — | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.billing.manage | P | — | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.support_access.request | — | P | — | — | — | — | — | — | — | — | — | — | — | — |
| platform.support_access.approve | P | — | — | — | — | — | — | — | — | — | — | — | — | — |

## Tenant workspace and membership permissions

| Atomic permission key | Platform Owner | Super Admin | Founder Owner | Founder Staff | Tenant Owner | Tenant Admin | Manager | Sales Staff | Project Manager | Developer | Designer | Support Staff | Finance Staff | Customer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| tenant.workspace.read | — | — | — | — | P | P | C | — | — | — | — | — | — | C |
| tenant.workspace.update | — | — | — | — | P | C | — | — | — | — | — | — | — | — |
| tenant.members.read | — | — | — | — | P | P | C | — | — | — | — | — | — | C |
| tenant.members.invite | — | — | — | — | P | C | — | — | — | — | — | — | — | — |
| tenant.members.update | — | — | — | — | P | C | — | — | — | — | — | — | — | — |
| tenant.members.remove | — | — | — | — | P | C | — | — | — | — | — | — | — | — |
| tenant.roles.read | — | — | — | — | P | P | — | — | — | — | — | — | — | — |
| tenant.roles.assign | — | — | — | — | P | C | — | — | — | — | — | — | — | — |
| tenant.audit.read | — | — | — | — | P | C | — | — | — | — | — | — | — | — |
| tenant.data.export.request | — | — | — | — | P | C | — | — | — | — | — | — | C | C |
| tenant.data.export.approve | — | — | — | — | P | C | — | — | — | — | — | — | — | — |

## CRM, sales and delivery permissions

| Atomic permission key | Founder Owner | Founder Staff | Tenant Owner | Tenant Admin | Manager | Sales Staff | Project Manager | Developer | Designer | Support Staff | Finance Staff | Customer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| crm.leads.read | P | C | P | C | C | C | — | — | — | — | — | — |
| crm.leads.create | P | C | P | C | C | C | — | — | — | — | — | — |
| crm.leads.update | P | C | P | C | C | C | — | — | — | — | — | — |
| crm.leads.assign | P | — | P | C | C | — | — | — | — | — | — | — |
| crm.contacts.read | P | C | P | C | C | C | — | — | — | C | — | — |
| crm.contacts.create | P | C | P | C | C | C | — | — | — | — | — | — |
| crm.contacts.update | P | C | P | C | C | C | — | — | — | — | — | — |
| crm.services.read | P | C | P | P | C | C | — | — | — | — | — | C |
| crm.services.create | P | — | P | C | — | — | — | — | — | — | — | — |
| crm.services.update | P | — | P | C | — | — | — | — | — | — | — | — |
| sales.quotations.read | P | C | P | C | C | C | C | — | — | — | — | C |
| sales.quotations.create | P | C | P | C | C | C | — | — | — | — | — | — |
| sales.quotations.update_draft | P | C | P | C | C | C | — | — | — | — | — | — |
| sales.quotations.issue | P | C | P | C | C | C | — | — | — | — | — | — |
| sales.quotations.approve | P | — | P | C | — | — | — | — | — | — | — | C |
| sales.orders.read | P | C | P | C | C | C | C | — | — | — | C | C |
| sales.orders.create | P | C | P | C | C | C | — | — | — | — | — | — |
| sales.orders.update | P | C | P | C | C | C | — | — | — | — | — | — |

## Delivery, support, finance and cross-cutting permissions

| Atomic permission key | Founder Owner | Founder Staff | Tenant Owner | Tenant Admin | Manager | Sales Staff | Project Manager | Developer | Designer | Support Staff | Finance Staff | Customer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| delivery.projects.read | P | C | P | C | C | C | C | C | C | C | — | C |
| delivery.projects.create | P | — | P | C | C | — | C | — | — | — | — | — |
| delivery.projects.update | P | C | P | C | C | — | C | — | — | — | — | — |
| delivery.projects.assign | P | — | P | C | C | — | C | — | — | — | — | — |
| delivery.tasks.read_assigned | P | C | P | C | C | — | P | C | C | — | — | C |
| delivery.tasks.create | P | C | P | C | C | — | P | — | — | — | — | — |
| delivery.tasks.update_assigned | P | C | P | C | C | — | P | C | C | — | — | — |
| delivery.tasks.assign | P | — | P | C | C | — | C | — | — | — | — | — |
| delivery.updates.create | P | C | P | C | C | — | P | C | C | — | — | — |
| delivery.designs.submit | P | C | P | C | — | — | C | C | P | — | — | — |
| delivery.designs.review | P | C | P | C | C | — | P | C | C | — | — | — |
| delivery.designs.approve | P | — | P | C | — | — | — | — | — | — | — | C |
| delivery.files.read_shared | P | C | P | C | C | C | C | C | C | C | — | C |
| delivery.files.upload_assigned | P | C | P | C | C | — | C | C | C | C | — | C |
| delivery.files.share_customer | P | — | P | C | C | — | C | — | — | — | — | — |
| support.tickets.read_assigned | P | C | P | C | C | — | C | — | — | P | — | C |
| support.tickets.create | P | C | P | C | C | — | — | — | — | P | — | P |
| support.tickets.assign | P | — | P | C | C | — | — | — | — | C | — | — |
| support.tickets.update_assigned | P | C | P | C | C | — | — | — | — | P | — | — |
| support.messages.reply | P | C | P | C | C | — | — | — | — | P | — | C |
| support.messages.read_internal | P | C | P | C | C | — | C | — | — | P | — | — |
| finance.invoices.read | P | — | P | C | C | — | — | — | — | — | P | C |
| finance.invoices.create | P | — | P | C | — | — | — | — | — | — | C | — |
| finance.invoices.update_draft | P | — | P | C | — | — | — | — | — | — | C | — |
| finance.payments.read_status | P | — | P | C | C | — | — | — | — | — | P | C |
| finance.payments.reconcile | P | — | P | — | — | — | — | — | — | — | C | — |
| finance.refunds.request | P | — | P | — | — | — | — | — | — | — | C | — |
| finance.refunds.approve | P | — | P | — | — | — | — | — | — | — | — | — |
| finance.subscriptions.read | P | — | P | C | — | — | — | — | — | — | C | C |
| finance.subscriptions.manage | P | — | P | — | — | — | — | — | — | — | C | — |
| data.export.execute | P | — | P | C | — | — | — | — | — | — | C | — |
| accounts.suspend | P | — | P | C | — | — | — | — | — | — | — | — |
| audit.read | P | — | P | C | — | — | — | — | — | — | C | — |
| analytics.read | P | — | P | C | C | C | C | — | — | C | C | — |
| ai.use | C | C | C | C | C | C | C | C | C | C | C | — |
| integrations.read_metadata | P | C | P | C | — | — | C | C | — | — | — | — |
| integrations.manage | P | — | P | C | — | — | — | — | — | — | — | — |

## Mandatory caveats and unresolved approval

1. The proposed grants above must be reconciled with exact job descriptions and the permission matrix before production seed data is created.
2. All C grants require a documented delegator, scope, assignment/approval predicate and audit event.
3. No role may approve its own high-impact request. Finance refund approval must be performed by a separate authorized approver; the Finance Staff role does not receive approval by default.
4. Customer permissions only apply to the customer's own linked records and customer-visible fields. Customer approval is limited to the relevant design/quotation/order workflow.
5. Platform Owner and Super Admin permissions never grant routine access to tenant business records.
6. Founder Business Staff and Tenant Staff are not interchangeable roles.
7. No wildcard grant is permitted. New permission keys require an explicit mapping and tests.
8. This document is a proposed planning matrix. It does not authorize production role seeding or claim authorization is functional/tested.
