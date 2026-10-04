# FRP-025: Typst API annotation accommodation

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Declare typst as a named pdf_generator option at two API surfaces. Commit intent suggests Typst support, but the audited implementation only widens annotations; the external renderer/consumer motivation is not recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

Extend `Literal['wkhtmltopdf', 'chrome']` with typst for `download_pdf` and `get_print`. No Typst renderer, dispatch branch, binary installation, or Print Format schema change is added by this customization.

### Limitations and risks

An annotation is not runtime support. Do not promise Typst output or successful generation without an independently verified implementation.

## Implementation and evidence

- [`frappe/utils/print_format.py`](../../frappe/utils/print_format.py)
- [`frappe/utils/print_utils.py`](../../frappe/utils/print_utils.py)

Symbols/contracts: `download_pdf`, `get_print`, pdf_generator type annotation.

Related history: [`8cf623b6c1`](https://github.com/kehwar/frappe/commit/8cf623b6c1). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Static source inspection confirms both annotations; no renderer test was added or run. If downstream uses typst, identify its renderer and test end-to-end output separately before declaring runtime support.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Revisit the actual generator dispatch and downstream dependencies after merges. Retire if official annotations cover the option or no consumer requires it.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
