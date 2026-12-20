# BusinessOS Requirements Vault — Current Planning Baseline

**Version:** 2.2  
**Date:** 20 December 2026  
**Status:** Phase 0 planning baseline closed with carry-forward gates; Phase 1 foundation in development.

## 1. Status vocabulary

Use only these feature statuses:
- **Planned:** captured in scope; not yet designed in sufficient detail.
- **Designed:** behavior, data, permissions and acceptance criteria documented.
- **In Development:** implementation actively underway.
- **Functional:** real behavior works in the intended environment.
- **Tested:** appropriate tests passed and evidence recorded.
- **Approved:** authorized product owner accepted the result.
- **Released:** deployed to intended users after release gates pass.
- **Deprecated:** intentionally retired with migration/replacement plan.

A planning decision approved in `PHASE0_DECISION_REGISTER.md` does not make an application feature Functional, Tested, Approved or Released.

## 2. Global requirements

| ID | Requirement | Planning status | Acceptance evidence |
|---|---|---|---|
| BOS-CORE-001 | Official name is BusinessOS everywhere | In Development | Public app source uses BusinessOS; full content audit pending |
| BOS-NAV-001 | No sidebar at any screen/breakpoint | In Development | Public app authored without sidebar; viewport verification pending |
| BOS-NAV-002 | Desktop horizontal/contextual navigation | In Development | Public desktop navigation authored; keyboard/viewport tests pending |
| BOS-NAV-003 | Responsive mobile top/adaptive bottom navigation | In Development | Mobile bottom navigation authored; Android viewport tests pending |
| BOS-ARCH-001 | Modular Monolith before justified service split | Designed | Architecture review |
| BOS-ARCH-002 | Founder business and customer workspace are separate contexts | Designed | Permission/data-boundary review |
| BOS-DEL-001 | Delivered files at repository root | Designed | ZIP/repository root listing |
| BOS-DEL-002 | No nested folders in delivery archive | Designed | Archive integrity check |
| BOS-TRUTH-001 | No invented metrics, customers, testimonials, prices or achievements | Designed | Content audit |
| BOS-TRUTH-002 | No simulated success for integrations/business actions | Designed | End-to-end tests |
| BOS-SEC-001 | Server-side and database authorization | Planned | Negative permission tests |
| BOS-SEC-002 | Tenant isolation for all tenant-owned records | Planned | Cross-tenant RLS tests |
| BOS-SEC-003 | Workspace-scoped memberships and role grants | Designed | Multi-workspace access tests |
| BOS-I18N-001 | Hindi and English support | In Development | Public landing language toggle authored; full app localization pending |
| BOS-A11Y-001 | Keyboard, focus, labels, contrast, assistive technology | In Development | Skip link, focus styles and reduced-motion support authored; audit pending |
| BOS-MOTION-001 | Central motion tokens and reduced-motion support | Designed | Motion/reduced-motion tests |
| BOS-COST-001 | Free-first; paid services require explicit approval | Designed | Dependency/cost review |
| BOS-QA-001 | No feature release without acceptance evidence | Designed | Release checklist |
| BOS-GOV-001 | Security incident, audit, backup and recovery governance | Designed | Policy review and later operational tests |
| BOS-DATA-001 | Authorized tenant-scoped data export | Designed | Export permission and isolation tests |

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

ID ranges reserve traceable identifiers; they do not imply every child requirement is fully specified.

## 4. Dependencies

- Identity → profiles → memberships → roles/permissions → tenant-scoped modules.
- Tenant model + RLS → CRM, projects, orders, files, finance, support and analytics.
- Services/catalogue → lead/enquiry → quotation → order → onboarding → project → tasks/milestones → approvals → invoice/payment → support.
- Content management → public website and Experience Center publishing.
- Audit/notifications → privileged changes and user-facing workflow events.
- Provider abstraction + server-side secrets → AI, payments, email and webhooks.
- Design tokens + navigation + motion → every frontend surface.
- Backup/recovery + observability → production release readiness.

## 5. Requirement-to-code and evidence map

The first Phase 1 public foundation files have been committed on `phase1-foundation`. Source mapping is assigned only where a file exists. Build and browser evidence remains pending.

| Requirement ID | Source file(s) | Test/evidence reference | Status |
|---|---|---|---|
| BOS-CORE-001 | `App.tsx`, `index.html` | Source review; full branding audit pending | In Development |
| BOS-PUB-001 | `App.tsx`, `index.html` | Public landing page source; build/browser test pending | In Development |
| BOS-NAV-001 | `App.tsx`, `styles.css` | No-sidebar structure authored; viewport audit pending | In Development |
| BOS-NAV-002 | `App.tsx`, `styles.css` | Desktop horizontal nav authored; keyboard test pending | In Development |
| BOS-NAV-003 | `App.tsx`, `styles.css` | Mobile bottom nav authored; Android viewport test pending | In Development |
| BOS-I18N-001 | `App.tsx` | English/Hindi public copy and toggle authored; locale test pending | In Development |
| BOS-A11Y-001 | `App.tsx`, `styles.css` | Skip link, focus and reduced-motion rules authored; accessibility audit pending | In Development |
| BOS-DSN-001 | `styles.css` | Initial responsive style tokens/layout authored; design QA pending | In Development |
| BOS-ARCH-001 | `package.json`, `vite.config.ts`, `tsconfig.json` | Configuration review; clean build pending | In Development |
| BOS-DEL-001 | Root-level source/config files | Root listing; packaging test pending | In Development |

No backend, auth, database or tenant-isolation source mapping is assigned because those capabilities have not been implemented. Do not infer test success from a Git commit.

Add a row for every detailed child requirement before its module enters development. Do not invent code paths or evidence links.

## 6. Required detailed requirement fields

Every detailed requirement must include:
- Requirement ID and title.
- Description and business reason.
- Actor(s) and permission scope.
- Preconditions and dependencies.
- Normal flow and failure/edge cases.
- Data entities and sensitivity classification.
- Acceptance criteria.
- Test cases and evidence links.
- Status, owner, target phase and change history.

## 7. Change control

Never silently delete or weaken a requirement. Record change request ID, old/new behavior, reason, impacted modules, migration/test implications, approver and date. Preserve deprecated requirements for traceability.

## 8. Current Phase 0 status

The Owner has approved the planning decisions recorded through **DEC-024** in `PHASE0_DECISION_REGISTER.md`:
- DEC-001 through DEC-020 are approved planning baselines.
- DEC-021 (payment provider selection) is deferred.
- DEC-022 through DEC-024 are approved planning baselines.

These approvals do not approve every technical detail, exact retention period, provider capability, legal interpretation, production SQL, deployed policy, or implementation. Physical database constraints and provider-specific operational capabilities remain subject to technical verification.

No application feature is currently claimed as Functional, Tested or Released solely on the basis of planning approval. Phase 0 is closed for the planning/documentation baseline by Owner instruction; carry-forward technical, provider, legal and implementation gates remain active. Phase 1 is authorized and In Development. Its source mapping and evidence remain limited to the public foundation; see `PHASE1_FOUNDATION_IMPLEMENTATION_PLAN.md` and `PHASE1_FOUNDATION_VERIFICATION_REPORT.md`.
