# BusinessOS — Provider & Hosting Compatibility Review

**Review date:** 20 December 2026  
**Status:** Official public documentation reviewed; project-specific settings still unverified.  
**No paid service selected or approved.**

## 1. Supabase backups and Free plan

Official Supabase documentation reviewed:
- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/kb/faqs/platform/free-plan-backups
- https://supabase.com/pricing

Findings from the current published documentation:
- Supabase states automatic daily backups are available on Pro, Team and Enterprise plans; the listed retention is 7 days for Pro, 14 days for Team and up to 30 days for Enterprise.
- Free projects do not receive automatic backups. Supabase recommends regular logical exports using Supabase CLI.
- Database backups do not include Storage API objects; the file objects require a separate backup/recovery plan.
- PITR is a paid add-on and is not part of the free-first baseline.
- Free projects may pause after a period of inactivity and have finite project/database/storage quotas.

**BusinessOS decision:** Keep the ₹0/free-first preference. Do not promise automated backups, a specific RPO/RTO or production-grade recovery on Free. Before real customer data, define and test manual database export plus separate Storage object recovery, or obtain explicit approval for a paid plan. Project-specific plan and settings remain unverified because no Supabase project settings evidence was provided.

## 2. GitHub Pages suitability conflict

Official GitHub documentation reviewed:
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

GitHub Pages documentation says Pages is not intended or allowed as free hosting for an online business, e-commerce site, or a website primarily directed at facilitating commercial transactions or commercial SaaS. BusinessOS is intended as a commercial business platform/SaaS and may facilitate orders/payments.

**Decision impact:** The earlier DEC-005 technology note that names GitHub Pages as the initial static frontend host conflicts with the intended production use. Keep React + TypeScript + Vite, Supabase, PostgreSQL and Modular Monolith unchanged. Mark GitHub Pages production hosting as **blocked pending owner decision**; it may only be considered for non-commercial documentation/demo use if consistent with GitHub's current terms. A compliant alternative host must be researched and explicitly approved before production deployment. No alternative is selected in this review.

## 3. Other provider governance

No payment, email/SMS, AI inference, analytics, file-storage add-on or custom-domain provider is selected. DEC-020 requires purpose, data scope, permission, security, cost, terms and fallback review before any connection. DEC-021 keeps payment provider selection deferred.

## 4. Evidence limitations

Public documentation is not proof of the user's actual Supabase organization plan, project settings, database version, storage configuration, GitHub account plan, repository visibility, Pages eligibility or billing configuration. Those require inspection of the actual dashboards and owner confirmation.

## 5. No-spend rule

No paid plan, PITR, custom domain, email/SMS service, AI API or hosting subscription is authorized by this review. No card or billing setup should be initiated without explicit owner approval.
