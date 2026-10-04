# FRP-031: Low-level error-log suppression

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Leave error recording to higher-level callers instead of automatically creating Error Logs for integration request failures and lock timeouts. Reduced duplicate/noisy logging is inferred from the removals; no more specific operational rationale is recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

`frappe.integrations.utils.make_request` no longer calls frappe.log_error before reraising a caught exception. `filelock` no longer logs before raising LockTimeoutError. Exceptions remain visible to callers.

A historical raise_exception parameter in filelock was removed again; optional timeout suppression is not active.

### Limitations and risks

Failures may go unrecorded if callers do not log them. This is logging suppression, not exception suppression, retry or successful recovery. The two sites are independently usable but grouped under the approved logging policy.

## Implementation and evidence

- [`frappe/integrations/utils.py`](../../frappe/integrations/utils.py)
- [`frappe/utils/synchronization.py`](../../frappe/utils/synchronization.py)

Symbols/contracts: `make_request`, `filelock`, `LockTimeoutError`.

Related history: [`162a2d8300`](https://github.com/kehwar/frappe/commit/162a2d8300), [`8e896a0a5c`](https://github.com/kehwar/frappe/commit/8e896a0a5c). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Mock integration failures and lock acquisition timeouts; assert exceptions still propagate and low-level log_error is not called. Check higher-level monitoring/recording paths separately.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review new logging/error-handling paths after merges. Retire when equivalent official logging policy exists or explicit caller-level monitoring makes this alteration unnecessary.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
