# BusinessOS — ERD / Schema / Authorization Crosswalk

**Version:** 1.0  
**Date:** 20 December 2026  
**Status:** Corrected design review worksheet

| Entity/table group | ERD | Schema dictionary | Permission keys | RLS policy group | Scope |
|---|---|---|---|---|---|
| auth.users / profiles | Identity | Identity | Profile allowlist | Profile | Identity |
| founder_businesses / tenants / business_scopes | Scope registry | Scope registry | Platform/tenant workspace | Registry | Platform registry |
| tenant_memberships / invitations | Identity/auth | Identity/auth | tenant.members.* | Membership/invitations | Tenant |
| platform_roles / assignments | Identity/auth | Identity/auth | platform.roles.* | Platform role assignments | Platform |
| tenant_roles / membership_roles | Identity/auth | Identity/auth | tenant.roles.* | Tenant role assignments | Tenant |
| permissions / role_permissions | Identity/auth | Identity/auth | Atomic catalogue | Role catalogue | Platform catalogue |
| audit_logs | Governance | Identity/auth | audit.read | Audit | Explicit scope |
| customer_profiles / leads / contacts | CRM | CRM | crm.* | CRM | Business scope |
| services / service_categories | CRM | CRM | crm.services.* | Services | Business scope |
| quotations / versions / items | Sales | Sales | sales.quotations.* | Quotations | Business scope |
| orders | Sales/delivery | Delivery | sales.orders.* | Orders | Business scope |
| projects / milestones / tasks / updates | Delivery | Delivery | delivery.* | Projects/tasks | Business scope |
| design_reviews / revisions | Delivery | Delivery | delivery.designs.* | Designs | Business scope |
| files_metadata | Delivery | Delivery | delivery.files.* | Files/storage | Parent scope |
| invoices / items | Finance | Finance | finance.invoices.* | Invoices | Billing scope |
| payment_records / refund_records | Finance | Finance | finance.payments.*, finance.refunds.* | Payments/refunds | Billing scope |
| subscriptions / events | Finance | Finance | finance.subscriptions.* | Subscriptions | Billing scope |
| support_tickets / messages | Support | Support | support.* | Support | Business scope |
| notifications | Communications | Communications | Own recipient workflow | Notifications | User + optional scope |
| platform_settings / versions | Platform content | Platform content | platform.settings.* | Platform settings | Platform |
| content_pages / versions | Platform content | Platform content | platform.content.* | Content | Platform |
| integration_connections / events | Integrations | Integrations | integrations.* | Integrations | Platform/business |
| demo_entries / versions / tags / reviews | Experience Center | Experience Center | platform.content.* / curator permission | Experience Center | Platform |

## Required completion checks

- [ ] Every dictionary table is in ERD or explicitly classified as a support table.
- [ ] Every ERD entity has a dictionary entry.
- [ ] Every entity has a single owner-scope rule.
- [ ] Every permission key maps to one or more RLS predicates.
- [ ] Every RLS predicate maps to a verified identity, scope, membership, assignment and visibility rule.
- [ ] Every child relation has a same-scope FK/constraint design.
- [ ] Any polymorphic reference (e.g. files parent) has a validated registry or typed FK alternative.
- [ ] No implementation evidence is inferred from planning documents.
