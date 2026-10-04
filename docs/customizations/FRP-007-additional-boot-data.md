# FRP-007: Additional application boot data

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Give apps a dedicated namespaced boot-data container. Core boot sequencing owns this container; the reason existing boot hooks were unsuitable is not recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

Near the end of `get_bootinfo`, initialize `bootinfo.additional_bootinfo = {}` and invoke every `get_additional_bootinfo` callback with that dictionary. Callbacks populate it by mutation; their return values are ignored. Import indentation changes are nonfunctional.

### Limitations and risks

Later callbacks can overwrite earlier keys. Exceptions interrupt boot; large/private values can affect payload size or expose data. The container is initialized late, so earlier contributions to that key would be replaced.

## Implementation and evidence

- [`frappe/boot.py`](../../frappe/boot.py)

Symbols/contracts: `get_bootinfo`, `get_additional_bootinfo`.

Related history: [`0710c832bd`](https://github.com/kehwar/frappe/commit/0710c832bd). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Register two app callbacks on a test site and assert merged/mutated output, call order, collision behavior, user-specific data and failure handling; inspect the browser boot payload.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review placement relative to other boot hooks and security filtering. Retire if an official boot-data convention supplies the same consumer contract.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
