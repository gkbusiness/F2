# BusinessOS — Requirements Traceability & Phase 0 Coverage Matrix

**Version:** 1.0  
**Status:** Architecture-level coverage map; detailed child requirements still need decomposition before each module is implemented.  
**Source of truth:** Current unified BusinessOS master prompt, Requirements Vault and Decision Register.

## 1. Global requirement coverage

| Requirement ID | Requirement | Current artifact | Phase 0 coverage | Evidence still required |
|---|---|---|---|---|
| BOS-CORE-001 | Exact BusinessOS brand | PRODUCT_ARCHITECTURE.md, README.md | Designed | Later content/brand audit |
| BOS-NAV-001 | No sidebar at any breakpoint | REQUIREMENTS_VAULT.md, DESIGN_MOTION_SYSTEM.md | Designed | Later route/viewport tests |
| BOS-NAV-002 | Desktop horizontal/contextual nav | REQUIREMENTS_VAULT.md | Planned | Detailed nav spec and usability tests |
| BOS-NAV-003 | Adaptive mobile navigation | REQUIREMENTS_VAULT.md | Planned | Android/iOS viewport tests |
| BOS-ARCH-001 | Modular Monolith | PRODUCT_ARCHITECTURE.md, DEC register | Designed | Source architecture review |
| BOS-ARCH-002 | Founder vs customer context isolation | ERD, security docs, DEC-022/024 | Designed | Physical schema and RLS tests |
| BOS-DEL-001/002 | Root-only source and ZIP delivery | DELIVERY_DEPLOYMENT_STRATEGY.md | Designed | Archive validation during delivery |
| BOS-TRUTH-001/002 | No fake claims or simulated success | Requirements Vault, Decision Register | Designed | Content and end-to-end tests |
| BOS-SEC-001/002/003 | Server auth, tenant isolation, membership scopes | ERD, permission, RLS, table-level design | Designed | DDL, deployed policies and tests |
| BOS-I18N-001 | Hindi + English | Requirements Vault, product architecture | Planned | Translation inventory and locale tests |
| BOS-A11Y-001 | Accessibility | Requirements Vault, DEC-016 | Designed baseline | WCAG target, audit and assistive tests |
| BOS-MOTION-001 | Motion/reduced-motion system | DESIGN_MOTION_SYSTEM.md | Designed | Component implementation and tests |
| BOS-COST-001 | Free-first; no unapproved spend | Decision Register, provider review | Designed | Per-provider cost gate at selection |
| BOS-QA-001 | Evidence-based quality gates | Roadmap, Requirements Vault | Designed | Actual CI/test evidence |
| BOS-GOV-001 | Incident, audit, backup, recovery | Lifecycle, security docs, DEC-011–020 | Designed | Provider/legal evidence and later drills |
| BOS-DATA-001 | Tenant-scoped data export | Lifecycle, permission matrix, DEC-013 | Designed | Export workflow implementation/tests |

## 2. Module inventory coverage

| Module ID range | Module | Architecture / planning reference | Phase 0 state |
|---|---|---|---|
| BOS-PUB-001–020 | Public website | PRODUCT_ARCHITECTURE.md, roadmap | Inventory captured; child specs pending |
| BOS-ID-001–020 | Identity/auth | ERD, schema dictionary, security architecture | Logical design; implementation pending |
| BOS-ADM-001–040 | Owner/Admin Control Centers | Product architecture, permission matrix | Boundaries captured; detailed screens pending |
| BOS-CUS-001–030 | Customer workspace | Product architecture, RLS matrix | Journeys captured; child specs pending |
| BOS-STF-001–020 | Staff workspace | Product architecture, role baseline | Assignment boundaries captured |
| BOS-STU-001–025 | Website/Digital Experience Studio | Product architecture, design system | Inventory only; detailed editor spec pending |
| BOS-EXP-001–020 | Experience Center | Product architecture, demo schema | Future target only; no count/achievement claimed |
| BOS-OPS-001–040 | Business operations | ERD, schema dictionary, crosswalk | Data model baseline; workflows need state specs |
| BOS-GRW-001–020 | Growth OS | Product architecture, roadmap | Inventory only |
| BOS-SAL-001–020 | Sales intelligence | Product architecture, permission matrix | Inventory only |
| BOS-ORD-001–015 | Smart Order | Product architecture | Inventory only |
| BOS-ACA-001–020 | Academy | Product architecture | Inventory only |
| BOS-AI-001–030 | AI products | Product architecture, DEC-020 | Provider/cost/privacy gates pending |
| BOS-MOT-001–020 | Motion system | DESIGN_MOTION_SYSTEM.md | Designed |
| BOS-DSN-001–030 | Global design system | DESIGN_MOTION_SYSTEM.md | Design baseline; component specs pending |
| BOS-DOM-001–015 | Domain/hosting management | Product architecture, provider review | Inventory only; provider choices deferred |
| BOS-BIL-001–025 | Billing/subscriptions | ERD, permission matrix, DEC-021 | Logical baseline; payment provider deferred |
| BOS-CS-001–015 | Customer success | Product architecture | Inventory only |
| BOS-DEV-001–020 | Developer/integrations | ERD, DEC-020 | Governance baseline; owner model needs final DDL |
| BOS-GOV-001–025 | Enterprise governance | Lifecycle, security, decision register | Planning baseline; operational controls pending |

## 3. Requirement-to-code mapping policy

No source paths are assigned because no application source files were present in the reviewed repository root. The Requirements Vault must continue to use “Not yet assigned” until actual code exists and has been inspected. Do not invent file paths or test evidence.

## 4. Phase 0 completeness interpretation

Phase 0 can establish architecture, module inventory, requirement IDs, dependencies, security/data design, decision records, test strategy and open gates. It cannot truthfully mark every module child requirement fully Designed without detailed behavior, actors, permissions, edge cases and acceptance criteria. Child requirement decomposition is a planned implementation-preparation activity and must be completed before each module enters development.

## 5. Acceptance evidence

A row is complete only when its named artifact exists and is reviewed. “Designed” is not “Functional”; “approved planning baseline” is not implementation approval; a test plan is not a passing test.
