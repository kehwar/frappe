# FRP-012: Relaxed field customization

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Allow schema/customization configurations deliberately restricted upstream. Core validation owns those restrictions; precise downstream use cases and app-only alternatives are not recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

Disable `check_hidden_and_mandatory` during DocType field validation. Customize Form no longer blocks clearing reqd or read_only on standard fields. Add allowed fieldtype groups for Text to Read Only and Text to Link/Dynamic Link; the existing fieldtype validation still applies.

The hidden-required-field test now expects insertion to succeed and uses force=True in a separate stale-DocType cleanup.

### Limitations and risks

This does not globally bypass validation or permissions. Hidden required fields may be unfillable; editable/non-required standard fields can violate controller assumptions. The fieldtype groups may permit transitions among their members, so inspect the existing validator rather than assuming only one directional conversion.

## Implementation and evidence

- [`frappe/core/doctype/doctype/doctype.py`](../../frappe/core/doctype/doctype/doctype.py)
- [`frappe/core/doctype/doctype/test_doctype.py`](../../frappe/core/doctype/doctype/test_doctype.py)
- [`frappe/custom/doctype/customize_form/customize_form.py`](../../frappe/custom/doctype/customize_form/customize_form.py)

Symbols/contracts: `validate_fields`, `allow_property_change`, `ALLOWED_FIELDTYPE_CHANGE`, `validate_fieldtype_change`.

Related history: [`9ac9f7a1aa`](https://github.com/kehwar/frappe/commit/9ac9f7a1aa), [`940fa1a0dd`](https://github.com/kehwar/frappe/commit/940fa1a0dd), [`0d5fd757d7`](https://github.com/kehwar/frappe/commit/0d5fd757d7), [`853bb604f0`](https://github.com/kehwar/frappe/commit/853bb604f0). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

One existing DocType assertion was adapted to the relaxed schema. Run `bench --site <test-site> run-tests --app frappe --module frappe.core.doctype.doctype.test_doctype` on a disposable site. Add supported/unsupported standard-field property and fieldtype-change cases, including DB conversion and controller behavior.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Preserve these as explicit policy choices; review each removal against new upstream invariants. Retire individual relaxations when consumers no longer need them or equivalent supported customization exists.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
