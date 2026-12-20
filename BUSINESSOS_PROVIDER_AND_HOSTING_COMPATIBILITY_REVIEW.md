# BusinessOS — Provider & Hosting Compatibility Review

**Review date:** 20 December 2026  
**Status:** Official public documentation reviewed; project-specific settings still unverified.  
**No paid service selected or approved. Netlify Free is selected as the target for the Phase 1 static public frontend only; account connection and deployment remain pending.**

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

**Decision impact:** The earlier DEC-005 technology note that names GitHub Pages as the initial static frontend host conflicts with the intended production use. Keep React + TypeScript + Vite, Supabase, PostgreSQL and Modular Monolith unchanged. Mark GitHub Pages production hosting as **blocked pending owner decision**; it may only be considered for non-commercial documentation/demo use if consistent with GitHub's current terms. A compliant alternative host must be reviewed before deployment. Netlify Free is selected as the target for the Phase 1 static public frontend only, subject to account eligibility and connection. Cloudflare is not selected. This target choice does not approve paid upgrades or imply a live deployment.

## 3. Alternative static-host candidate — Cloudflare Pages (not selected)

Official Cloudflare material reviewed:
- Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Self-Serve Subscription Agreement: https://www.cloudflare.com/terms-update/
- Service-specific terms: https://www.cloudflare.com/service-specific-terms-application-services/
- Pricing: https://www.cloudflare.com/plans/

The current Pages documentation lists a Free tier with bounded build concurrency/monthly builds, file count and asset-size limits. Cloudflare's Self-Serve Subscription Agreement prohibits processing or collecting personal or business credit-card information on an Internet Property receiving Free Services. Cloudflare's Free Services are also provided without a production SLA and may be modified or discontinued under the agreement.

**Assessment:** Cloudflare Pages may be evaluated only as a static frontend hosting candidate if the BusinessOS payment flow never processes or collects card details on the free-hosted Internet Property, payment is handled on a provider-hosted page, current service terms are rechecked, and the owner accepts the availability/limits. This is not a legal determination, provider selection, account connection or deployment approval. No dynamic backend, secrets, privileged APIs or sensitive customer data should be placed in the static frontend.

## 4. Selected Phase 1 static frontend target — Netlify Free

Official Netlify documentation reviewed:
- Pricing and credits: https://www.netlify.com/pricing/
- Credit-based plan details: https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
- Commercial-use FAQ: https://www.netlify.com/solutions/web-applications/
- Self-Serve Subscription Agreement: https://www.netlify.com/pdf/self-serve-subscription-agreement.pdf

Current published information indicates:
- Netlify explicitly states that its Free plan may be used for commercial products.
- Free includes 300 monthly credits with a hard cap and no auto-recharge; the plan is not charged, but projects can be paused when the credit limit is reached.
- Free supports Git-based deployment, preview URLs, custom domains with SSL and global CDN; actual limits and feature terms can change.
- The service agreement sets an age threshold and says the applicable minimum age may be higher outside the United States. The Privacy Policy also says Netlify does not knowingly provide services to users under 16. Account eligibility and any required adult/guardian account ownership must be checked before account creation or use.

**Decision:** Netlify Free is selected as the target host for the Phase 1 static public frontend only. The root-level `netlify.toml` config sets the Vite build command/output and baseline security headers. Its official FAQ expressly permits commercial use; the free plan has a 300-credit monthly hard cap, no auto-recharge and may pause projects at the limit. This is not a production SLA or a guarantee of uninterrupted service. Keep paid upgrades disabled; do not use Netlify's optional database, AI, forms or other services for BusinessOS backend data. Supabase remains the planned backend. No Netlify account is connected, no site is created, and no deployment has yet been performed. Account eligibility and any required adult/guardian account ownership must be confirmed by the account owner before connection.

## 5. Other provider governance

No payment, email/SMS, AI inference, analytics, file-storage add-on or custom-domain provider is selected. DEC-020 requires purpose, data scope, permission, security, cost, terms and fallback review before any connection. DEC-021 keeps payment provider selection deferred.

## 6. Evidence limitations

Public documentation is not proof of the user's actual Supabase organization plan, project settings, database version, storage configuration, GitHub account plan, repository visibility, Pages eligibility or billing configuration. Those require inspection of the actual dashboards and owner confirmation.

## 7. No-spend rule

No paid plan, PITR, custom domain, email/SMS service, AI API or hosting subscription is authorized by this review. No card or billing setup should be initiated without explicit owner approval.
