# FRP-005: Safe-execution extensibility

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Provide supported app-owned extensions to restricted execution/evaluation globals without monkey patching the sandbox implementation. The official base has no corresponding globals-extension hooks.

## Behavior

Compared with the incorporated official base in the review snapshot:

`safe_exec_globals` callbacks receive the current safe globals from `get_safe_globals`; `safe_eval_globals` receive evaluation globals after the built-in whitelist is applied. Returned dictionaries are merged; later updates may replace earlier names. Hook callbacks can also mutate the supplied dictionaries.

The same changed module exposes document retrieval and timezone helpers; their authoritative behavior is recorded in FRP-017 and FRP-018. Workflow-specific globals belong to FRP-002.

### Limitations and risks

These are privileged trusted-app extensions, not a security boundary against untrusted hook code. Exposed names can weaken restrictions or replace globals. Hook exceptions propagate. Any added Document access must respect the caller's intended permission model.

## Implementation and evidence

- [`frappe/utils/safe_exec.py`](../../frappe/utils/safe_exec.py)
- [`frappe/hooks.py`](../../frappe/hooks.py)
- [`hooks.md`](../../hooks.md)

Symbols/contracts: `get_safe_globals`, `safe_eval`, `safe_exec_globals`, `safe_eval_globals`.

Related history: [`e48dc16f05`](https://github.com/kehwar/frappe/commit/e48dc16f05), [`2b47879a42`](https://github.com/kehwar/frappe/commit/2b47879a42). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No dedicated globals-hook tests were added in the fork diff. Add no-hook, multi-hook, mutation/returned-dict, conflicting-name and failure tests, plus security regression cases for the intended allowlist. Existing Server Script coverage is insufficient to certify sandbox safety.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review hook timing relative to built-in restrictions and new sandbox internals. Retire when official extension hooks provide equivalent controlled behavior.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
