# BusinessOS Product Architecture

## 1. Product identity and purpose
BusinessOS is an integrated Business Operating System + Digital Business Platform + Enterprise SaaS Ecosystem. The first market is India; worldwide expansion is a later objective. Hindi and English are primary interface languages.

Two operating contexts must not be confused:
- **Founder-operated service business:** the Owner and authorized staff operate the founder's own service business.
- **Customer-operated workspace:** each customer uses BusinessOS to manage their own orders, projects, approvals, documents, and support.

These contexts share platform infrastructure but have separate permissions, data boundaries, and navigation.

## 2. Product domains and module inventory

### A. Public website
Home; About; Services; Pricing; Portfolio; Website Demo Gallery; UI/UX Showcase; Process; Testimonials; Achievements; FAQ; Blog; Contact; Login; Registration; Privacy; Terms; Refund Policy; other approved legal pages. Content is editable only by authorized roles. Unverified content uses clearly marked placeholders and is not published as fact.

### B. Identity and access
Registration; login; session lifecycle; profile; account status; role assignments; permission grants; organization membership; invitations; recovery flows; audit events. Authorization is enforced server-side and at database level.

### C. Universal Admin Control Center
Owner; Super Admin; Admin; Manager; Sales Staff; Project Manager; Developer; Designer; Support Staff; Finance Staff. Owner has the highest authority. Admin capabilities cover branding, theme, navigation, public content, services, pricing, discounts, customers, staff, roles, projects, CRM, orders, quotations, invoices, payments, expenses, AI configuration and quotas, notifications, subscriptions, automation, maintenance mode, legal content, analytics, settings, and audit logs.

### D. Customer Experience Platform
Registration; secure login; profile; dashboard; service discovery; quotation access; orders; project tracking; milestones; task visibility; file uploads; documents; requirements; previews; approvals; revision requests; final approval; invoices; payment status; support tickets and conversations; notifications; account settings. A customer can access only explicitly authorized records belonging to their tenant/account.

### E. Staff Workspace
Assigned work; tasks; projects; status; deadlines; internal notes; files; team communication; activity; notifications. Staff access is assignment- and permission-scoped. Internal notes and private operational information are never exposed to customers by default.

### F. Website and Digital Experience Studio
Website projects; requirements; page inventory; page management; UI/UX workflow; component catalogue; previews; revision history; customer approvals; development status; quality checks; deployment status; maintenance tracking. Multiple customer projects must be supported without cross-tenant access.

### G. Experience Center
Website demos; industry demos; UI/UX examples; component showcases; design variations; responsive previews; interactive demonstrations; search; filters; categories; tags; quality ratings; versions. **25,000+ combinations is a future scalability target, not a current count or achievement.** Publish only entries that pass the Level 5 quality gate. The quality rubric must be defined before publishing.

### H. Business Operations Suite
CRM; leads; onboarding; projects; tasks; quotations; orders; invoices; payments; expenses; documents; support; notifications; activity logs; business analytics.

CRM stages: New Lead → Contacted → Interested → Proposal Sent → Negotiation → Converted / Lost. Track source, score, assignment, follow-up, contact history, notes, lost reason, and conversion. Lead scoring and forecasts must be explainable and distinguished from verified actuals.

Customer onboarding after order acceptance collects business information, pages, logo, images, content, reference sites, domain preferences, design preferences, and project-specific requirements. Show missing information, checklist progress, and reminders.

Quotations support line items, quantity, pricing, discounts, taxes, milestones, PDF output, customer approval, expiry, and version history. Design approval supports submission, preview, feedback, revision history, final approval, and timestamps.

### I. Growth OS
Marketing plans; campaign planning; content calendar; social planning; acquisition attribution; conversion analysis; campaign analytics; growth reporting. Report only measured data with provenance and date ranges.

### J. Sales Intelligence
Pipeline; lead intelligence; assignments; follow-ups; forecasting; conversion; revenue reporting; performance analytics. Clearly label estimates/forecasts separately from collected and reconciled revenue.

### K. Smart Order and Customer Guidance Center
Service discovery; guided requirement collection; comparisons; quote requests; recommendations based on configured facts; order progress; customer assistance. Never invent prices or promise unsupported delivery outcomes.

### L. BusinessOS Academies
Learning modules; courses; lessons; progress; resources; assessments; certificates only after assessment and issuance logic are implemented and verified; admin content management.

### M. AI Enterprise Intelligence
Business Assistant; Marketing Studio; Caption Generator; Website Studio; CRM Assistant; Lead Discovery. Provider adapters, secure server-side credentials, Hindi/English, quotas, usage history, cost controls, permissions, error states, and configurable providers. No UI may imply AI is live until a provider is configured and a real request succeeds. Never put private API keys in browser code.

### N. Motion Intelligence
Central motion tokens; durations; easing; transitions; interaction states; page transitions; scroll reveals; reduced-motion support; performance guardrails. See `DESIGN_MOTION_SYSTEM.md`.

### O. Global Design Intelligence
Tokens; typography; colors; spacing; layout; grid; responsive breakpoints; components; forms; buttons; cards; tables; navigation; dialogs; feedback; accessibility. See `DESIGN_MOTION_SYSTEM.md`.

### P. Domain and Hosting Management
Domain records; lifecycle; hosting records; renewals; deployment status; DNS information; customer domain preferences. Do not store registrar passwords or expose credentials. Store only non-secret metadata and secure references where justified.

### Q. Subscription and Billing
Plans; billing cycles; subscription status; renewal dates; invoice history; payment records; refunds; usage limits. Payment success is recorded only after verified provider confirmation and server-side verification. Do not store raw card or bank credentials.

### R. Customer Success
Feedback; support history; customer health indicators; follow-ups; renewal reminders; escalations; satisfaction measurement. Any health score must have documented inputs and must not be presented as objective fact without qualification.

### S. Developer and Integration Platform
API management; integrations; webhooks; API documentation; access controls; integration logs; developer settings. Secrets are server-side, scoped, rotatable, and never logged.

### T. Enterprise Governance
RBAC; tenant isolation; audit trails; security policies; data governance; backup and recovery; system health; compliance support. Compliance claims require legal and technical review; do not claim certification without evidence.

## 3. Application architecture
Start with a **modular monolith**:
- One web application and one primary relational database.
- Domain modules with explicit ownership and interfaces.
- Shared identity, permission, audit, notification, file metadata, and configuration services.
- Server-side functions for privileged operations and external integrations.
- Split into independent services only when measured scale, team boundaries, or reliability requirements justify it.

Avoid premature microservices, duplicated business rules, and direct browser access to privileged data.

## 4. Proposed technology baseline
- Frontend: React + TypeScript + Vite.
- Styling: original token-driven CSS; no dependency on a generic template.
- Backend/database/auth: Supabase + PostgreSQL + Supabase Auth, subject to account configuration and free-tier constraints.
- Hosting: GitHub Pages for static frontend assets; backend remains separately hosted.
- Source control: GitHub.
- Testing: TypeScript checks, unit/component tests, browser journey tests, SQL policy tests, accessibility checks, and manual mobile verification.

This is a proposed baseline, not an installed or tested stack. Re-evaluate before Phase 1 if platform constraints or free-tier terms change.

## 5. Core domain boundaries
- **Identity:** user accounts, profiles, memberships, role/permission assignments.
- **Tenant:** organization/business boundary and membership.
- **Sales:** leads, contacts, pipeline, follow-ups, quotations.
- **Delivery:** orders, projects, milestones, tasks, approvals, files.
- **Finance:** invoices, payments, refunds, expenses.
- **Support:** tickets, messages, escalations.
- **Content:** pages, services, pricing content, blog, portfolio, testimonials.
- **Platform:** settings, audit, notifications, integrations, AI usage, automation.
- **Experience Center:** demo records, versions, tags, quality reviews.

## 6. Critical workflows
1. Visitor → public service discovery → registration/login → enquiry or quote request.
2. Lead → contact → qualification → proposal → negotiation → converted/lost.
3. Accepted quote/order → customer onboarding → project setup → milestones/tasks.
4. Staff work → internal QA → customer preview → feedback/revision → final approval.
5. Invoice issued → provider checkout → server-side provider verification → payment status update.
6. Customer support request → assignment → response → resolution/escalation.
7. Owner configuration → permission validation → audit record → published configuration.

Each workflow requires explicit states, allowed transitions, actor permissions, audit events, failure states, and acceptance tests before it can be marked Functional.

## 7. Cross-cutting requirements
Security, tenant isolation, accessibility, responsive behavior, Hindi/English localization, observability, data retention, backup/restore, performance budgets, error handling, and truthful product states apply to every module.
