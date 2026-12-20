# BusinessOS — Phase 0 Decision Register

**Purpose:** Track decisions before implementation.  
**Current state:** Draft proposals only; Owner approval is pending.

## 1. Decision statuses
- Proposed — suggested, not accepted.
- Approved — explicitly accepted by Owner.
- Rejected — explicitly declined.
- Deferred — intentionally postponed.
- Superseded — replaced by a newer approved decision.

## 2. Decision log
| ID | Decision | Current proposal | Status | Approval evidence |
|---|---|---|---|---|
| DEC-001 | Product name | BusinessOS, exact spelling | Approved by prior explicit product requirement | Governing product brief |
| DEC-002 | Navigation | No sidebar anywhere; responsive top navigation and adaptive mobile navigation | Approved by prior explicit product requirement | Governing product brief |
| DEC-003 | Initial architecture | Modular monolith; avoid premature microservices | Proposed | Pending Phase 0 review |
| DEC-004 | Frontend | React + TypeScript + Vite | Proposed | Pending Owner approval |
| DEC-005 | Backend/database | Supabase + PostgreSQL | Proposed | Pending Owner approval |
| DEC-006 | Initial hosting | GitHub Pages for static frontend only, subject to deployment/security limitations | Proposed | Pending Owner approval |
| DEC-007 | Repository delivery | Every delivered source/config/doc/sql file directly in repository root; no nested project folders | Approved by prior explicit product requirement | Governing product brief |
| DEC-008 | Initial language support | Hindi and English | Approved by prior explicit product requirement | Governing product brief |
| DEC-009 | Tenant model | A user may belong to multiple tenants; tenant-owned records carry tenant scope | Proposed | Pending Owner approval |
| DEC-010 | Payment integration | No provider selected until a real billing phase is approved | Proposed | Pending Owner approval |

## 3. Constraints that must not be silently changed
- Free/open-source-first; no paid API, subscription, or infrastructure without explicit approval.
- No fake functionality or claims of successful operations without backend/provider confirmation.
- No sidebar in desktop or mobile layouts.
- Owner, Super Admin, tenant Admin, staff, and customer scopes remain distinct.
- Tenant isolation must be enforced by server/database policy.
- Existing working features must be preserved if a repository with application code is later supplied.

## 4. Phase 0 exit gate
Phase 0 is not complete until:
- Product architecture and module boundaries are reviewed.
- Requirements Vault IDs, dependencies, and acceptance criteria are reviewed.
- Database entities and tenant ownership are reviewed.
- Permission matrix and sensitive-action approvals are reviewed.
- Security, privacy, backup, and recovery requirements are reviewed.
- Proposed technology and deployment choices are approved or revised.
- Owner explicitly approves moving to Phase 1.

## 5. Owner review notes
Record each change with decision ID, date, rationale, impact, and approval. Do not overwrite prior decisions without retaining their history.
