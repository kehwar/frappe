# FRP-013: Custom-field isolation

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Reorganize custom data fields into a dedicated tab through Customize Form. This requires coordinated Custom Field and Property Setter writes; the reason an app-only command was unsuitable is not recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

The Actions button confirms and calls whitelisted `isolate_custom_fields`. It reads uncached metadata, deletes custom Tab/Section/Column Break fields, inserts a `custom_fields_tab` after the last standard field, chains remaining custom data fields through insert_after, deletes the field_order Property Setter, clears cache and reloads the form.

It returns without changing layout when no custom non-layout fields exist.

### Limitations and risks

This is destructive to custom layout/order, not just a display filter. A data field named custom_fields_tab can collide; custom layout fields with that name are part of the deletion set. Writes use ignore_permissions=True internally, so verify the callable method's outer authorization. Non-Administrator users cannot delete Administrator-owned layout fields: CustomField.on_trash still rejects this despite ignore_permissions, so isolation can fail. Repetition and metadata ordering need tests.

## Implementation and evidence

- [`frappe/custom/doctype/customize_form/customize_form.py`](../../frappe/custom/doctype/customize_form/customize_form.py)
- [`frappe/custom/doctype/customize_form/customize_form.js`](../../frappe/custom/doctype/customize_form/customize_form.js)
- [`frappe/custom/doctype/custom_field/custom_field.py`](../../frappe/custom/doctype/custom_field/custom_field.py) — unchanged deletion-controller dependency.

Symbols/contracts: `CustomizeForm.isolate_custom_fields` and its client action.

Related history: [`5681a4af42`](https://github.com/kehwar/frappe/commit/5681a4af42). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Use a disposable DocType with standard/custom data and layout fields; assert remaining data, new tab/order, Property Setter removal, repeat behavior, no-data behavior, naming collision, Administrator-owned layout fields and unauthorized-call handling.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review field ordering and Customize Form RPC/permission changes after merges. Retire when official layout tooling offers the required operation.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
