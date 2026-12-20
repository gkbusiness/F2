# BusinessOS Requirements Vault

## 1. Status vocabulary
- **Planned:** captured in scope; not yet designed in sufficient detail.
- **Designed:** behavior, data, permissions, and acceptance criteria documented.
- **In Development:** implementation actively underway.
- **Functional:** real behavior works in the intended environment.
- **Tested:** appropriate automated/manual tests passed and evidence recorded.
- **Approved:** authorized product owner accepted the result.
- **Released:** deployed to intended users after release gates pass.
- **Deprecated:** intentionally retired with migration/replacement plan.

A status must never be advanced based on appearance alone. Functional requires real behavior. Tested requires evidence. Released requires deployment and acceptance evidence.

## 2. Global requirements

| ID | Requirement | Initial status | Acceptance evidence |
|---|---|---|---|
| BOS-CORE-001 | Official name is BusinessOS everywhere | Designed | Branding/content audit |
| BOS-NAV-001 | No sidebar on any screen or breakpoint | Designed | UI route and viewport audit |
| BOS-NAV-002 | Desktop horizontal/contextual navigation | Planned | Keyboard and responsive tests |
| BOS-NAV-003 | Mobile responsive top/bottom navigation | Planned | Android/iOS viewport tests |
| BOS-ARCH-001 | Modular monolith before justified service split | Designed | Architecture review |
| BOS-ARCH-002 | Two distinct operating contexts: founder business and customer tenant workspace | Designed | Permission/data-boundary review |
| BOS-DEL-001 | All delivered files at repository root | Designed | ZIP root listing |
| BOS-DEL-002 | No nested folders in delivery archive | Designed | Archive integrity check |
| BOS-TRUTH-001 | No invented metrics, customers, testimonials, prices, or achievements | Designed | Content audit |
| BOS-TRUTH-002 | No simulated success for integrations or business actions | Designed | End-to-end tests |
| BOS-SEC-001 | Authorization enforced server-side and at database level | Planned | Negative permission tests |
| BOS-SEC-002 | Tenant isolation for all tenant-owned records | Planned | Cross-tenant RLS tests |
| BOS-I18N-001 | Hindi and English support | Planned | Locale and content tests |
| BOS-A11Y-001 | Keyboard, focus, labels, contrast, screen-reader support | Planned | Accessibility audit |
| BOS-MOTION-001 | Central motion tokens and reduced-motion support | Designed | Motion and reduced-motion tests |
| BOS-COST-001 | Free-first; paid services require explicit approval | Designed | Dependency and cost review |
| BOS-QA-001 | No phase released without acceptance evidence | Designed | Release checklist |

## 3. Module inventory

| ID range | Module / capability group | Initial status |
|---|---|---|
| BOS-PUB-001–020 | Public website, legal pages, editable content | Planned |
| BOS-ID-001–020 | Registration, login, profiles, sessions, roles | Planned |
| BOS-ADM-001–040 | Owner/Admin Control Center and configuration | Planned |
| BOS-CUS-001–030 | Customer workspace, orders, projects, documents, support | Planned |
| BOS-STF-001–020 | Staff workspace and assignment-scoped access | Planned |
| BOS-STU-001–025 | Website/Digital Experience Studio | Planned |
| BOS-EXP-001–020 | Experience Center, quality gate, versioning | Planned |
| BOS-OPS-001–040 | CRM, onboarding, orders, tasks, quotations, finance | Planned |
| BOS-GRW-001–020 | Growth OS and marketing measurement | Planned |
| BOS-SAL-001–020 | Sales pipeline and forecasting | Planned |
| BOS-ORD-001–015 | Smart Order and customer guidance | Planned |
| BOS-ACA-001–020 | Academy, lessons, progress, assessments | Planned |
| BOS-AI-001–030 | AI products, provider adapters, quotas, cost controls | Planned |
| BOS-MOT-001–020 | Motion engine and interaction standards | Designed |
| BOS-DSN-001–030 | Global design system | Designed |
| BOS-DOM-001–015 | Domain and hosting records/lifecycle | Planned |
| BOS-BIL-001–025 | Plans, subscriptions, invoices, payments, refunds | Planned |
| BOS-CS-001–015 | Customer success, retention, escalation | Planned |
| BOS-DEV-001–020 | APIs, webhooks, integrations, developer settings | Planned |
| BOS-GOV-001–025 | Governance, audit, backup, recovery, security | Planned |

The ranges reserve traceable IDs; they do not imply every requirement inside a range is fully specified. Detailed child requirements must be added before the corresponding module enters development.

## 4. Required requirement record fields
Every detailed requirement must include:
- Requirement ID and title.
- Description and business reason.
- Actor(s) and permission scope.
- Preconditions and dependencies.
- Normal flow and failure/edge cases.
- Data entities and sensitivity classification.
- Acceptance criteria.
- Test cases and evidence links.
- Status, owner, target phase, and change history.

## 5. Dependency map (high level)
- Identity → profiles → memberships → roles/permissions → tenant-scoped modules.
- Tenant model + RLS → CRM, projects, orders, files, finance, support, analytics.
- Services/catalogue → lead/enquiry → quotation → order → onboarding → project → tasks/milestones → approvals → invoice/payment → support/customer success.
- Content management → public website and Experience Center publishing.
- Audit/notifications → all privileged changes and user-facing workflow events.
- Provider abstraction + server-side secrets → AI, payments, email, webhooks.
- Design tokens + navigation + motion → every frontend surface.
- Backup/recovery + observability → production release readiness.

## 6. Change control
Never silently delete or weaken a requirement. Record change request ID, old/new behavior, reason, impacted modules, migration/test implications, approver, and date. Preserve deprecated requirements for traceability.

## 7. Phase 0 exit criteria
- All product domains listed and boundaries reviewed.
- Owner/Admin/Customer/Staff contexts distinguished.
- Data and security model reviewed.
- Root-only delivery and deployment constraints documented.
- Design and motion standards documented.
- Phase roadmap and release gates approved.
- Open questions and risks assigned for resolution.

**Current overall status:** Phase 0 planning baseline prepared; owner review/approval pending. No application feature is Functional, Tested, Approved, or Released yet.
