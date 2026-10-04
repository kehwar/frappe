# FRP-018: Timezone conversion utilities

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Convert system-local timestamps to UTC and expose both conversion directions to safe scripts. A core utility/sandbox allowlist change provides a common interface; the reason an app-local utility was insufficient is not recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

New `convert_timezone_to_utc(timestamp)` localizes naive datetime inputs using get_system_timezone, then converts to UTC; aware inputs retain their own source timezone. The existing `convert_utc_to_timezone` helper is newly included in safe-execution VALID_UTILS alongside the new reverse helper. The official base already has the forward conversion implementation.

### Limitations and risks

The reverse helper's timezone lookup/localize happens before its try block, so an invalid system timezone on a naive input is not covered by its UnknownTimeZoneError fallback. Inputs must be datetime-like, not arbitrary strings. DST ambiguous/nonexistent times and aware versus naive values need explicit policy checks.

## Implementation and evidence

- [`frappe/utils/data.py`](../../frappe/utils/data.py)
- [`frappe/utils/safe_exec.py`](../../frappe/utils/safe_exec.py)

Symbols/contracts: `convert_timezone_to_utc`, `convert_utc_to_timezone`, `VALID_UTILS`.

Related history: [`88bcfb3a81`](https://github.com/kehwar/frappe/commit/88bcfb3a81). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add naive system-local, aware non-system-zone, UTC round trips, invalid timezone and DST edge cases; assert both helpers are available in safe scripts. Existing date utility tests do not establish these additions.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Check upstream timezone libraries and sandbox allowlists. Retire when official helpers and exposure provide the same conversion contract.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
