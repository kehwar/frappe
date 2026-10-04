# FRP-026: Test-runner file-path support

- Category: test-infrastructure
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Accept repository-relative Python test filenames as well as dotted module names, easing fork test/debug workflows without replacing Bench's shared runner.

## Behavior

Compared with the incorporated official base in the review snapshot:

When module contains / or ends in .py, test_runner.main removes a trailing .py, replaces / with ., and strips leading/trailing dots. For any nonempty module it sets app to the first dotted component, even if an app argument was supplied.

### Limitations and risks

This is string conversion, not filesystem path resolution. Absolute paths, apps/frappe prefixes, Windows separators and non-module filenames are not normalized to importable modules. The inferred app can override the requested app.

## Implementation and evidence

- [`frappe/test_runner.py`](../../frappe/test_runner.py)

Symbols/contracts: `main`, module/app normalization.

Related history: [`3b284c983d`](https://github.com/kehwar/frappe/commit/3b284c983d). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted normalization tests were added. On a disposable Bench site compare `bench --site <test-site> run-tests --app frappe --module frappe/tests/test_virtual_doctype.py` with the dotted module form. Add extension/slash/dotted/app-override and unsupported-path cases.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review CLI module/app semantics after upstream runner changes. Retire once official file-path support meets fork workflows.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
