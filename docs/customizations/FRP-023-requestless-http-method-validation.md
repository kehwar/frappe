# FRP-023: Requestless HTTP-method validation

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Allow whitelisted method execution in contexts without an HTTP request. The shared validation function previously dereferenced the request unconditionally outside safe_exec.

## Behavior

Compared with the incorporated official base in the review snapshot:

`is_valid_http_method` returns early when frappe.local has no request attribute, after the existing safe_exec early return. Ordinary request method validation remains unchanged.

### Limitations and risks

The guard detects attribute absence, not request=None. It bypasses only HTTP-method enforcement, not the separate whitelist or other permissions. Non-HTTP callers must provide their own appropriate execution authorization.

## Implementation and evidence

- [`frappe/handler.py`](../../frappe/handler.py)

Symbols/contracts: `is_valid_http_method`.

Related history: [`df4c4ab555`](https://github.com/kehwar/frappe/commit/df4c4ab555). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add absent request, None request, safe_exec, allowed and rejected HTTP verbs, and ordinary execute_cmd authorization checks.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review request-context creation and validation sequencing after merges. Retire when official requestless execution handles the same contexts.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
