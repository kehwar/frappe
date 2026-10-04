# FRP-009: Custom authentication precedence

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Allow a custom authentication hook to establish the user before built-in Authorization processing. The official base invokes auth hooks after OAuth/API-key validation.

## Behavior

Compared with the incorporated official base in the review snapshot:

`validate_auth_via_hooks()` runs first. If the session user is already neither empty nor Guest afterward, `validate_auth()` returns without built-in OAuth/API-key processing. Otherwise the existing Authorization processing and final failure check continue.

### Limitations and risks

The early-return condition checks the current session, not whether this invocation's hook changed it. An already-authenticated session may therefore skip validation of a supplied header. Trusted auth hooks must establish users safely; test interactions with sessions and invalid credentials.

## Implementation and evidence

- [`frappe/auth.py`](../../frappe/auth.py)

Symbols/contracts: `validate_auth`, `validate_auth_via_hooks`.

Related history: [`c9707072b9`](https://github.com/kehwar/frappe/commit/c9707072b9). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added in the diff. Add hook-authenticated, Guest/no-hook, valid/invalid API and OAuth headers, already-authenticated sessions, and failing-hook cases using an isolated request context.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review auth-chain ordering and header validation whenever upstream changes authentication. Retire when official precedence/configuration matches the required semantics.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
