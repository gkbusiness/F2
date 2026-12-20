# BusinessOS Data and Security Architecture

## 1. Security principles
1. Deny by default; grant the minimum required permission.
2. Frontend route hiding is not authorization.
3. Enforce authorization in server-side functions and PostgreSQL Row Level Security (RLS).
4. Tenant-owned records must carry a tenant/organization key and be checked against authenticated membership.
5. A user's role in one tenant must not automatically grant access in another tenant.
6. Owner authority is scoped to the founder's platform/business context. A customer tenant administrator controls only their own tenant unless a separate, explicit platform-level role is granted.
7. Never expose Supabase service-role keys or other private secrets in frontend code.
8. Never store plaintext passwords, raw payment credentials, registrar passwords, or unnecessary sensitive data.
9. Privileged changes require audit events.
10. Logs must avoid secrets and unnecessary personal data.

## 2. Proposed relational entities
The following is a logical starting model, not executable production SQL. Exact columns, constraints, indexes, retention rules, and policies must be designed and reviewed before migration.

### Identity and tenancy
- `users` — preferably rely on Supabase Auth's managed identity rather than duplicating credentials.
- `profiles` — display name, locale, avatar metadata, user preferences.
- `tenants` — customer organization/business boundary.
- `tenant_memberships` — user-to-tenant membership and membership status.
- `roles` — role definitions, with clear platform-vs-tenant scope.
- `permissions` — atomic capabilities.
- `role_permissions` — role-to-permission mapping.
- `user_role_assignments` — user, role, scope, tenant (nullable only for approved platform scope), grantor, timestamps.

### Sales and customer
- `customers` — customer account metadata and tenant relation.
- `leads` — source, stage, score metadata, owner, status.
- `lead_contacts` — contact methods and history, access-controlled.
- `lead_activities` — notes, calls, follow-ups, outcomes.
- `services` — service catalogue.
- `pricing_plans` — published/configurable pricing definitions; do not assume a price until approved.
- `quotations` — versioned quote header, expiry, status, totals.
- `quotation_items` — service, description, quantity, unit price, discount, tax, line total snapshots.

### Delivery
- `orders` — accepted commercial request and lifecycle.
- `onboarding_records` — collected project requirements and completion state.
- `projects` — tenant, customer, manager, status.
- `project_milestones` — ordered milestones and state.
- `tasks` — assignee, due date, visibility classification, state.
- `design_submissions` — preview/version metadata and submitter.
- `design_feedback` — feedback and revision requests.
- `approvals` — actor, decision, timestamp, version reference.
- `file_objects` — storage object metadata, tenant, owner, classification; actual bytes stored in private storage.

### Finance
- `invoices` — immutable/versioned invoice details and status.
- `invoice_items` — line items.
- `payments` — provider reference, amount, currency, verification state, timestamps.
- `refunds` — provider reference, amount, reason, verification state.
- `expenses` — business expenses with controlled finance access.

### Support and platform
- `support_tickets` — tenant, requester, assignee, status, priority.
- `support_messages` — ticket-linked messages with visibility rules.
- `notifications` — recipient, type, delivery/read status.
- `activity_logs` — actor, action, entity, scope, timestamp, safe metadata.
- `ai_usage` — provider/model, feature, token/usage counts, cost estimate, result status; never store secrets.
- `automation_rules` — trigger, condition, action configuration, enabled state.
- `automation_runs` — execution status, attempts, safe error metadata.
- `integrations` — provider and connection metadata; secrets stored only in secure server-side secret facilities.
- `webhook_events` — event identity, signature verification state, idempotency key.
- `content_pages`, `testimonials`, `portfolio_items`, `blog_posts` — editorial records with publication state and approval metadata.
- `experience_demos`, `demo_versions`, `demo_tags`, `demo_quality_reviews` — demo catalogue and quality evidence.
- `system_settings` — typed, scoped, audited configuration; never use this as a general secret store.

## 3. Tenant isolation pattern
For every tenant-owned table:
- Include a non-null `tenant_id` wherever the record belongs to a tenant.
- Use foreign keys that prevent cross-tenant references where possible (composite tenant-aware constraints where appropriate).
- Create RLS policies for `SELECT`, `INSERT`, `UPDATE`, and `DELETE` independently.
- Verify membership and permission in the database policy or a trusted database function.
- Avoid trusting a tenant ID supplied by the browser; derive/validate scope from authenticated membership.
- Test both allowed and denied access using two separate test tenants.
- Ensure storage bucket/object policies follow the same tenant boundary.
- Review views, RPC functions, exports, search, analytics, and background jobs for leakage.

Platform-wide records and founder-owned business records need distinct scopes and explicit policy rules. Do not make every Owner role a universal bypass without a documented threat model and audit trail.

## 4. Authentication and session handling
Use managed authentication where appropriate. Define registration confirmation, password recovery, session expiry/refresh, account suspension, invitation acceptance, and account deletion/export flows. Do not reveal whether an email exists in recovery responses. Sensitive actions require re-authentication or additional verification where appropriate.

## 5. Payment security
- Use a payment provider's hosted/secure flow where possible.
- Create payment intent/order on the server.
- Verify provider signature and transaction state on the server.
- Make webhook processing idempotent.
- Never mark paid based only on a browser redirect or client message.
- Store provider references and verified status, not card/bank credentials.
- Reconcile provider events and internal ledger records.

## 6. AI and integration security
- Provider keys only in server-side secret storage.
- Apply per-tenant and per-user quotas and rate limits.
- Record feature, provider, usage, and cost metadata.
- Validate inputs and bound output size.
- Apply permission checks before sending business data to a provider.
- Disclose relevant third-party processing and data retention to users.
- Provide disabled/unconfigured states when provider credentials are absent.

## 7. Audit, backup, and recovery
Audit events should capture actor, scope, action, target, timestamp, outcome, and safe metadata. Protect audit records from ordinary modification. Define backup frequency, retention, encryption, recovery point objective (RPO), recovery time objective (RTO), and restoration drills before production. A backup is not proven until a restore test succeeds.

## 8. Privacy and data lifecycle
Classify data (public, internal, confidential, restricted). Define purpose, minimum collection, access, retention, export, deletion, and legal hold rules. Publish privacy/legal content only after appropriate review. Do not claim regulatory compliance or certification without evidence.

## 9. Security acceptance tests
- Tenant A cannot read/write Tenant B records through API, UI, SQL, search, export, or storage.
- Staff cannot access unassigned projects or finance data without permission.
- Customer cannot read internal notes or another customer's files.
- Admin cannot grant permissions beyond their authority.
- Client cannot forge payment success, approval, role, tenant, or audit fields.
- Invalid and expired sessions are rejected.
- Secrets do not appear in bundles, logs, source maps, or error messages.
- Webhook replay and duplicate delivery do not duplicate financial actions.
- Backup restore and recovery runbook are exercised.
