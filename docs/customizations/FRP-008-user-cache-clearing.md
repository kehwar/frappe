# FRP-008: Application user-cache clearing

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Invalidate app-owned user caches together with Frappe's user cache. Adding the hook at the core invalidation boundary avoids replacing the function.

## Behavior

Compared with the incorporated official base in the review snapshot:

At the end of `clear_user_cache(user=None)`, invoke every app `clear_user_cache` hook with `user` positionally. Hook return values are ignored, and core invalidation runs first.

### Limitations and risks

Callbacks must handle the actual user argument, including None for broad invalidation paths. Exceptions propagate after core invalidation and may prevent later callbacks. This is not a hook for every cache operation.

## Implementation and evidence

- [`frappe/cache_manager.py`](../../frappe/cache_manager.py)

Symbols/contracts: `clear_user_cache` and its app hook.

Related history: [`fee59a32fa`](https://github.com/kehwar/frappe/commit/fee59a32fa). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add single-user/None cases, multiple callback order, core-before-app behavior, and failure checks. Verify stale app data is actually removed.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review argument normalization and call sites after upstream merges. Retire once official user-cache hooks cover the same invalidation lifecycle.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
