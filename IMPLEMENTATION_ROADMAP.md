# BusinessOS Implementation Roadmap and Acceptance Gates

## Phase 0 — Product Architecture (closed for planning baseline)
Deliver: feature inventory; requirements vault; module boundaries; dependency map; logical data model; security model; root-only delivery strategy; deployment strategy; design system; motion system; test strategy; risks and decision register.

Closeout: Owner instructed final closeout and Phase 1 start on 20 December 2026. Technical/provider/legal items that cannot be evidenced from the repository are carried forward as mandatory gates. See `PHASE0_FINAL_CLOSEOUT_DECISION.md`. This is not a production-readiness declaration.

## Phase 1 — Foundation (In Development)
Scope: root-level React/TypeScript/Vite setup; original design-system foundation; bilingual public landing page; horizontal desktop navigation; responsive mobile bottom navigation; no-sidebar layout; accessibility foundations.

Started files: `package.json`, `index.html`, `main.tsx`, `App.tsx`, `styles.css`, `vite.config.ts`, `tsconfig.json`, `.gitignore`.

Acceptance: install, typecheck and build; no blank page or broken imports; no sidebar at any viewport; mobile no-overflow; keyboard navigation; reduced motion; direct route/refresh; Android and desktop browser verification. No production host is selected and deployment is not part of this initial code commit.

## Phase 2 — Authentication and Identity
Scope: managed authentication; registration/login/recovery; profiles; tenant memberships; role/permission model; account states; secure sessions.

Acceptance: verified auth journeys; unauthorized requests denied; role escalation denied; account lifecycle tested; no secrets in frontend.

## Phase 3 — Admin Control Center
Scope: owner/admin separation; staff directory; roles and permissions; settings; branding; public content/services/pricing management; audit log.

Acceptance: each role sees and changes only permitted settings; sensitive changes audited; customer-facing pages update only through authorized publication.

## Phase 4 — Customer Platform
Scope: customer dashboard; service discovery; enquiries/orders; project visibility; documents; approvals; support.

Acceptance: two-tenant negative tests; customer sees only own authorized data; internal notes hidden; uploads use private storage policies; workflow states tested.

## Phase 5 — Business Operations
Scope: CRM; leads; onboarding; quotations; orders; projects; tasks; invoices; payment integration preparation.

Acceptance: valid state transitions; quotation versioning; totals and taxes tested; payment is not marked successful without provider verification; audit events recorded.

## Phase 6 — Staff Workspace
Scope: assignments; tasks; project workflows; internal notes; file access; team communication; notifications.

Acceptance: unassigned records denied; role boundaries tested; customer/internal visibility rules verified.

## Phase 7 — Growth and Sales
Scope: campaigns; content planning; acquisition attribution; sales forecasts; conversion and revenue reporting.

Acceptance: reports trace to real data; forecasts visibly distinguished from actuals; empty states do not invent metrics.

## Phase 8 — AI Intelligence
Scope: provider adapters; Business Assistant; Marketing Studio; Caption Generator; Website Studio; CRM Assistant; Lead Discovery; quotas and cost controls.

Acceptance: configured provider integration tested end-to-end; unconfigured state clearly shown; server-side secrets; quota enforcement; errors and costs logged safely.

## Phase 9 — Experience Center
Scope: demo catalogue; categories/tags; responsive previews; version management; quality reviews; publishing gate.

Acceptance: quality rubric defined; each published demo has review evidence; no inflated demo counts; future 25,000+ target remains labelled as a target until achieved.

## Phase 10 — Automation and Enterprise
Scope: automation rules; domain/hosting metadata; subscriptions; governance; integrations; webhooks; backup/recovery.

Acceptance: permission checks on every action; retries/idempotency; secrets protected; restore drill succeeds; integration failure states tested.

## Phase 11 — Final Quality and Release
Scope: security audit; performance; responsive; accessibility; all critical journeys; documentation; deployment verification; release approval.

Acceptance: all release-blocking defects resolved; evidence attached to requirements; owner approval recorded; only genuinely deployed and tested features marked Released.

## Critical user journeys
- Visitor → registration.
- User → login/recovery.
- Customer → service discovery → enquiry/order.
- Customer → project tracking → design feedback/approval.
- Customer → support ticket.
- Staff → assigned tasks.
- Manager → project oversight.
- Admin → permitted business configuration.
- Owner → platform/business control.
- Finance role → invoice/payment reconciliation.
- Tenant A → denied access to Tenant B records.

## Test strategy
Use layered testing:
- Static: formatting, lint, type checking, dependency audit.
- Unit: business rules and validation.
- Component: form and interaction states.
- Integration: database and provider boundaries.
- Security: RLS, role escalation, tenant isolation, secret leakage.
- End-to-end: critical user journeys.
- Accessibility: automated checks plus keyboard/screen-reader review.
- Responsive: Android, iPhone-sized, tablet, desktop.
- Deployment: actual preview/Pages path and refresh behavior.

## Release discipline
A phase is not complete until its acceptance criteria pass. Keep a change log and evidence links in the Requirements Vault. If a dependency requires paid service or non-root deployment layout, stop and obtain explicit approval before committing.
