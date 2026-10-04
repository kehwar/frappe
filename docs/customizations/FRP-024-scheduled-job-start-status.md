# FRP-024: Scheduled-job Start status

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Align Scheduled Job Log schema/types with a status already written by the scheduler. This is a supporting core schema correction, not a new scheduling engine.

## Behavior

Compared with the incorporated official base in the review snapshot:

Add Start between Scheduled and Complete to the status Select options and generated DF.Literal. The existing ScheduledJobType.log_status('Start') emitter is unchanged; ScheduledJobLog.clear_old_logs changes are formatting only.

### Limitations and risks

This does not add new transitions or logging guarantees. Sites need normal schema synchronization; consumers that assume only three statuses need checking.

## Implementation and evidence

- [`frappe/core/doctype/scheduled_job_log/scheduled_job_log.json`](../../frappe/core/doctype/scheduled_job_log/scheduled_job_log.json)
- [`frappe/core/doctype/scheduled_job_log/scheduled_job_log.py`](../../frappe/core/doctype/scheduled_job_log/scheduled_job_log.py)

Symbols/contracts: Scheduled Job Log `status`; unchanged emitter `ScheduledJobType.log_status`.

Related history: [`51d2a0b963`](https://github.com/kehwar/frappe/commit/51d2a0b963). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Assert Start validates in metadata and appears during a scheduler run on a disposable site; confirm Complete/Failed paths and old-log cleanup are unchanged.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Retire once official schema/types include the emitted status and this fork has incorporated that release.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
