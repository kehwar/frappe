# FRP-011: Virtual DocType compatibility

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Support virtual-controller-backed form navigation and link display, and permit controller implementations rejected by strict method-shape checks. These are core call-site/controller-validation adaptations.

## Behavior

Compared with the incorporated official base in the review snapshot:

`get_link_title` returns the document name for virtual DocTypes. `get_next` delegates to a callable controller `get_next`, or obtains the sort value with controller `get_value(value, sort_field)` and calls `frappe.get_list` with a comparison filter and one-row limit.

`validate_controller` returns after importing the controller, bypassing the remaining static/instance-method validation, rather than merely accepting inherited/class methods. Regular-DocType navigation also removes the explicit `ignore_permissions=False` argument from `frappe.qb.get_query`; the checked-out Engine does not accept that keyword.

### Limitations and risks

The fallback comparator is based on prev and does not reproduce regular navigation's composite name tie-break/order logic. Controllers still need working runtime methods despite skipped validation. Custom get_next implementations own their filtering. Regular-DocType navigation executes its query without DocType or record-level permission enforcement and can return otherwise inaccessible document names.

## Implementation and evidence

- [`frappe/desk/search.py`](../../frappe/desk/search.py)
- [`frappe/desk/form/utils.py`](../../frappe/desk/form/utils.py)
- [`frappe/model/virtual_doctype.py`](../../frappe/model/virtual_doctype.py)
- [`frappe/tests/test_virtual_doctype.py`](../../frappe/tests/test_virtual_doctype.py)

Symbols/contracts: `get_link_title`, `get_next`, `validate_controller`, virtual controller `get_value`.

Related history: [`650e201281`](https://github.com/kehwar/frappe/commit/650e201281), [`bb07e138c5`](https://github.com/kehwar/frappe/commit/bb07e138c5), [`a958f61e1f`](https://github.com/kehwar/frappe/commit/a958f61e1f), [`67cd3f8ae7`](https://github.com/kehwar/frappe/commit/67cd3f8ae7), [`8eacd03386`](https://github.com/kehwar/frappe/commit/8eacd03386). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

The new virtual navigation test controller requires `get_value(doctype, name, fieldname)`, but the fallback calls it with two arguments. This source-level signature mismatch implies a TypeError before the assertions, rather than a verified navigation result. Even after correcting that mismatch, accepting either neighbor and asserting only for a nonempty result under-specifies ordering. The test was not executed here. On a disposable Bench site run `bench --site <test-site> run-tests --app frappe --module frappe.tests.test_virtual_doctype`. Add missing-method, inherited-method, prev/next, equal-sort, boundaries and permission tests.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review virtual-controller APIs and query signatures/authorization after merges. Retire components as equivalent official compatibility becomes available.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
