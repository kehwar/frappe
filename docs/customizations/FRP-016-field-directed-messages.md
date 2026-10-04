# FRP-016: Field-directed messages, errors and alerts

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Guide users from a message to the relevant form field. This requires a server message payload field and support in the shared client message/alert renderer, rather than changing each calling app.

## Behavior

Compared with the incorporated official base in the review snapshot:

`frappe.msgprint` accepts keyword-only `scroll_to_field`; `frappe.throw` accepts and forwards it. Truthy values are added to the message payload. After showing a dialog, client msgprint calls `cur_frm.scroll_to_field` if present. `frappe.show_alert`/toast does the same when its message object carries the option.

### Limitations and risks

This scrolls the current form, not a document identified by the message, and adds no field-name validation. Missing cur_frm/method is guarded; failures inside scroll_to_field are not caught. Server exceptions still follow the normal throw behavior.

## Implementation and evidence

- [`frappe/__init__.py`](../../frappe/__init__.py)
- [`frappe/public/js/frappe/ui/messages.js`](../../frappe/public/js/frappe/ui/messages.js)

Symbols/contracts: `msgprint`, `throw`, `frappe.show_alert`, `frappe.toast`, `scroll_to_field`.

Related history: [`fd121dc0df`](https://github.com/kehwar/frappe/commit/fd121dc0df). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted regression tests were added. Add server payload/exception assertions and browser checks for message, thrown validation error, toast, missing form and invalid field. Verify hidden/tabbed field navigation against FRP-014.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review message serialization and form navigation after merges. Retire when the official message API carries equivalent field-directed context.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
