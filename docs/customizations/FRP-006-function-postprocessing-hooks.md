# FRP-006: Function postprocessing hooks

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Expose reusable function-result extension points for apps, notably ERPNext pricing, without consumer monkey patches. This is provider infrastructure; ERPNext's pricing policy remains documented in its own registry.

## Behavior

Compared with the incorporated official base in the review snapshot:

`wrap_with_hook(name)` runs the original function, then only the last registered hook with the same positional/keyword arguments plus `_hook.result`; the hook return replaces the function return. `wrap_with_hooks(name)` invokes all registered hooks in order and returns the last result.

In the multi-hook variant, `_hook.result` remains the original result, not the preceding hook's return. Without hooks, the original result is returned. This is postprocessing, not replacement of original execution.

### Limitations and risks

Exceptions propagate; callbacks are trusted app code. Adding `_hook` can conflict with a consumer keyword. Callers that discard return values require in-place mutation. Both decorated ERPNext pricing functions normally return None and their core callers discard results.

## Implementation and evidence

- [`frappe/tweaks.py`](../../frappe/tweaks.py)

Symbols/contracts: `wrap_with_hook`, `wrap_with_hooks`.

Related history: [`67cf17810b`](https://github.com/kehwar/frappe/commit/67cf17810b). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No direct decorator tests were added. Add assertions for original-before-hook order, last/all hook precedence, argument forwarding, original-result metadata, no-hook fallback, return values and failures. Test with the ERPNext fork's consuming pricing calls when both apps are installed.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Preserve provider contracts across both forks. Retire if equivalent official extension points replace the provider and ERPNext consumers have migrated. See [ERPNext pricing record](https://github.com/kehwar/erpnext/blob/b93dd219f1/docs/customizations/ERP-001-pricing-rule-customization.md).

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
