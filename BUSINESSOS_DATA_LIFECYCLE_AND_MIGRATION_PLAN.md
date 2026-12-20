# BusinessOS — Data Lifecycle, Backup & Migration Plan (Phase 0)

**Status:** Designed draft — Owner review required  
**Version:** 0.1  
**Date:** 20 December 2026

> Planning baseline only. No backups, restores, migrations, or retention jobs are currently configured or tested.

## 1. Data classification

| Class | Examples | Default handling |
|---|---|---|
| Public | Published website pages, approved demo catalogue | Public read only after publication approval |
| Internal | Project planning, non-sensitive operational metadata | Authorized staff and scoped tenant roles |
| Confidential | Customer contact data, quotations, invoices, support conversations | Strict scope access, least privilege, audit sensitive access |
| Restricted | Auth tokens, integration secrets, payment credentials, recovery tokens | Do not store raw secrets in ordinary application tables; use provider-managed secret storage |

## 2. Lifecycle stages

1. **Collection:** collect only data required for a defined workflow; record source and purpose where appropriate.
2. **Active use:** enforce scope, role, assignment, and customer visibility.
3. **Correction:** allow authorized correction with audit history for material changes.
4. **Export:** verify requester identity, scope, and permission; record export event; use protected delivery.
5. **Retention:** apply an approved retention schedule by data category and legal/business purpose.
6. **Deletion:** support account closure and deletion requests while preserving records that must lawfully be retained.
7. **Final purge:** remove expired data from primary systems and follow documented backup expiry behavior.

## 3. Retention schedule — approval required

Do not invent retention periods. The following schedule is intentionally marked **TBD** until legal, operational, and provider requirements are reviewed.

| Data category | Proposed retention trigger | Retention period | Owner decision |
|---|---|---|---|
| User profile | Account closure / last activity | TBD | Pending |
| Tenant business data | Contract end / tenant closure | TBD | Pending |
| Leads not converted | Last meaningful interaction | TBD | Pending |
| Quotations | Expiry / business record closure | TBD | Pending |
| Orders and projects | Completion / contract end | TBD | Pending |
| Invoices and payment records | Transaction date | TBD; legal/accounting review required | Pending |
| Support tickets | Resolution / account closure | TBD | Pending |
| Audit logs | Event date | TBD; security/legal review required | Pending |
| Uploaded files | Parent record deletion / expiry | TBD | Pending |
| Notifications | Delivery/read date | TBD | Pending |
| AI usage metadata | Request date | TBD; minimize prompt content | Pending |

## 4. Backup and recovery principles

- Select backup capabilities only after the Supabase project plan and provider terms are reviewed.
- Define recovery point objective (RPO) and recovery time objective (RTO) before production launch.
- Back up database and storage metadata; separately account for actual object-storage files.
- Encrypt backups where supported and restrict restore access.
- Keep backup access separate from ordinary application roles.
- Test restore into an isolated environment before claiming recoverability.
- Document who can initiate, approve, and verify a restore.
- Do not treat GitHub source control as a database backup.
- Do not promise a backup frequency or retention period until provider capabilities and plan limits are confirmed.

## 5. Migration strategy

1. Keep schema changes versioned and ordered.
2. Each migration must have a unique identifier, purpose, author, review status, and rollback/forward-repair plan.
3. Test migrations against a disposable non-production database first.
4. Prefer additive changes before destructive changes.
5. Backfill data in bounded, restartable batches.
6. Validate row counts, constraints, tenant boundaries, and representative queries after migration.
7. Do not drop or rename production columns until all dependent application versions are compatible.
8. Record migration execution and verification in the deployment log.
9. Keep application and database versions compatible during rollout.
10. Production migration requires an approved backup/restore path and a maintenance/rollback decision.

## 6. Deletion and archival controls

- Use `RESTRICT` for financial and audit relationships unless a reviewed legal/operational rule requires otherwise.
- Soft deletion is not a substitute for a documented final purge.
- Avoid cascade deletion from a user or tenant record into invoices, payment records, or audit history.
- Preserve minimal audit evidence for sensitive account, permission, and financial events as legally permitted.
- Anonymize or pseudonymize where appropriate only after the data model and downstream dependencies are reviewed.
- Record deletion requests and completion evidence without unnecessarily duplicating the deleted personal data.

## 7. Operational incidents

For suspected data exposure or corruption:
1. Restrict affected access using an approved incident procedure.
2. Preserve relevant audit evidence.
3. Identify affected scopes, records, and time window.
4. Avoid speculative claims about impact.
5. Restore or repair only under authorized review.
6. Record corrective actions and verify tenant isolation again.
7. Notify affected parties when required by applicable law and approved policy.

## 8. Open decisions before production

- Provider backup and restore capability and cost.
- RPO and RTO targets.
- Retention schedule for each data category.
- Data export and account deletion workflow.
- File storage provider, private access policy, and file retention.
- Incident response owner and escalation route.
- Whether a separate staging project is available within approved budget.
- Migration execution and rollback authority.

## 9. Acceptance checklist

- [ ] Data classification reviewed.
- [ ] Retention periods approved.
- [ ] Export and deletion workflow approved.
- [ ] Backup capability verified against current provider plan.
- [ ] Restore test completed in a non-production environment.
- [ ] RPO/RTO documented.
- [ ] Migration and rollback procedure tested.
- [ ] Storage files included in recovery design.
- [ ] Incident response owner and escalation route recorded.
