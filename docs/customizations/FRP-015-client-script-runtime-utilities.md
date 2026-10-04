# FRP-015: Client-script runtime utilities

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Provide a small client-side toolkit for custom code to observe form state and coordinate repeated asynchronous work. This approved umbrella retains separate component contracts; it does not imply the helpers depend on each other.

## Behavior

Compared with the incorporated official base in the review snapshot:

`frappe.is_saving` is initialized globally and set/reset at save start, callbacks and failure handlers. `Control.can_write()` reports `disp_status == 'Write'` rather than independently evaluating permissions.

`frappe.tweaks.restartable(fn, wait=300)` delays/coalesces calls, executes fn asynchronously, reruns with latest queued arguments during execution, and resolves waiting promises with the final result. desk.bundle imports the utility.

### Limitations and risks

Saving state is global, not per-form. No-change saves and failed mandatory checks in the existing save helper return without the new reset callbacks, potentially leaving frappe.is_saving true and the save promise pending; other early/exception paths also need coverage. Restartable does not cancel an in-flight function and has no rejection cleanup: caller promises can remain pending and execution state stuck when fn rejects. It uses lexical this rather than the returned wrapper's receiver. Only finite wait values are validated.

## Implementation and evidence

- [`frappe/public/js/frappe/form/form.js`](../../frappe/public/js/frappe/form/form.js)
- [`frappe/public/js/frappe/form/save.js`](../../frappe/public/js/frappe/form/save.js) — unchanged early-return dependency.
- [`frappe/public/js/frappe/form/controls/base_control.js`](../../frappe/public/js/frappe/form/controls/base_control.js)
- [`frappe/public/js/frappe/utils/tweaks.js`](../../frappe/public/js/frappe/utils/tweaks.js)
- [`frappe/public/js/desk.bundle.js`](../../frappe/public/js/desk.bundle.js)

Symbols/contracts: `frappe.is_saving`, `Control.can_write`, `frappe.tweaks.restartable`.

Related history: [`625cce5006`](https://github.com/kehwar/frappe/commit/625cce5006), [`444c7406fa`](https://github.com/kehwar/frappe/commit/444c7406fa), [`e98cdd5a9a`](https://github.com/kehwar/frappe/commit/e98cdd5a9a). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add save success/failure/early-return and concurrent-form tests; compare can_write with display statuses. For restartable, check initial debounce, queued reruns, shared final result, receiver semantics, invalid waits and rejection behavior.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review save callbacks and bundling after merges. Retire components separately if official client utilities meet their requirements, keeping the toolkit record authoritative.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
