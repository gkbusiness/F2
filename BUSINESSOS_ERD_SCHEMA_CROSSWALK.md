# BusinessOS — ERD & Schema Crosswalk Template

**Status:** Design worksheet; complete before production SQL.

| Logical entity | In schema dictionary? | In ERD? | Required scope | Parent/child integrity requirement | Status |
|---|---|---|---|---|---|
| profiles | Yes | Yes | Platform identity | Auth user ID unique | Review |
| tenants | Yes | Yes | Platform registry | Tenant ID is customer workspace identifier | Review |
| tenant_memberships | Yes | Yes | Tenant | Unique tenant/user membership; active status checked | Review |
| roles / permissions | Yes | Yes | Platform catalogue + governed tenant roles | Scope separation; tenant roles cannot grant platform roles | Review |
| membership_roles | Yes | Yes | Tenant membership | Role scope must match membership scope | Review |
| platform_role_assignments | Yes | Yes | Platform | Owner-controlled grant and audit | Review |
| invitations | Yes | Yes | Tenant | Invitation role constrained to target tenant role scope | Review |
| audit_logs | Yes | Yes | Platform / founder_business / tenant | Append-only for ordinary roles; scope explicit | Review |
| customer_profiles | Yes | Yes | Founder-business or tenant | Parent and all references share same scope | Correction required |
| leads | Yes | Yes | Founder-business or tenant | Parent-child scope match | Review |
| contacts | Yes | Yes | Founder-business or tenant | No cross-workspace sharing by default | Correction required |
| services | Yes | Yes | Founder-business or tenant | Explicit owner scope; category scope matches | Correction required |
| quotations / versions / items | Yes | Yes | Same as recipient scope | Composite scope keys across versions/items | Review |
| orders / projects | Yes | Yes | Founder-business or tenant | Scope-consistent conversion and project ownership | Review |
| project tasks / milestones / updates | Yes | Yes | Same as project | Project scope and assignment checks | Review |
| design reviews / revisions | Yes | Yes | Same as project | Parent project and file scope match | Review |
| files_metadata | Yes | Yes | Same as parent scope | Private storage object ownership and authorization | Review |
| invoices / items | Yes | Yes | Founder-business or tenant | Billing scope consistency; no broad cascade delete | Review |
| payment_records / refund_records | Yes | Partial | Same as invoice | Provider event idempotency; server-verified state | Correction required |
| subscriptions / events | Yes | Yes | Billing account scope | Unique provider event ID; scope consistency | Review |
| support_tickets / messages | Yes | Yes | Founder-business or tenant | Internal/customer-visible separation | Review |
| notifications | Yes | Yes | User + optional scope | Recipient authorization | Review |
| integration_connections / events | Yes | No/partial | Platform or tenant | Secret references only; tenant connection isolation | Correction required |
| platform_settings | Yes | Yes | Platform | Sensitive writes server-side | Review |
| content_pages / versions | Yes | Yes | Platform | Published version reference integrity | Review |
| demo_entries / versions / tags / reviews | Yes | Yes | Platform | Publication only after quality gate | Review |
| service_categories | Referenced/needs explicit entry | Partial | Same as service catalogue | Category and service owner scope match | Correction required |

This table is a review aid. “Yes” does not mean the entity definition is complete or implementation-ready.
