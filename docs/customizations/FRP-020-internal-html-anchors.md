# FRP-020: Internal HTML anchor preservation

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Keep fragment-only HTML links within the rendered document instead of converting them to site URLs. Shared URL-expansion logic owns the transformation.

## Behavior

Compared with the incorporated official base in the review snapshot:

`expand_relative_urls` adds `#` to the prefixes it leaves untouched, alongside mailto/data/tel. Other relative URL expansion behavior is unchanged.

### Limitations and risks

This only handles strings starting with # in attributes matched by the existing regular expression. It is neither HTML sanitization nor general URL normalization.

## Implementation and evidence

- [`frappe/utils/data.py`](../../frappe/utils/data.py)

Symbols/contracts: `expand_relative_urls`, nested `_expand_relative_urls`.

Related history: [`2774e5cba7`](https://github.com/kehwar/frappe/commit/2774e5cba7). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add href='#section' preservation, ordinary relative/root-relative URL expansion, and existing excluded-prefix regressions, including the supported quote/attribute forms.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review upstream URL parsing/expansion changes. Retire when official expansion preserves internal fragments.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
