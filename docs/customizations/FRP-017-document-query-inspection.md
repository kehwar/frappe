# FRP-017: Document query and inspection helpers

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Offer reusable document-object retrieval, change comparison and non-throwing link inspection. These are grouped as the approved inspection toolkit, with separate component contracts. Retrieval/inspection need core helper exposure; why an app-only helper module was insufficient is not fully recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

`frappe.get_all_docs` drops fields/pluck/as_list/as_dict kwargs, queries names through get_all, then returns an eagerly materialized list of full Documents. Its docstring incorrectly says yields and shows get_docs; it is not a generator. It is exposed in safe-execution globals.

`Document.get_diff` compares the pre-save document, falling back to amended_from, through Version.get_diff; it returns None without a comparison document.

Static/dynamic link checks gain internal generators yielding `(doc, reference_doctype, reference_docname, row)`; existing public checks still raise on the first link. `Document.check_if_linked(method='Delete')` checks these generators for any result. `Document.get_linked_docs` delegates to existing linked_with helpers using the DocType link map.

### Limitations and risks

get_all ignores ordinary list permissions and each get_doc does not automatically establish read access; callers must enforce their policy. Eager loading incurs one document load per name. Link checks retain Delete/Cancel-specific exclusions rather than finding every conceivable relationship; linked_docs follows its delegate's scope. Diff results depend on when the pre-save snapshot is available.

## Implementation and evidence

- [`frappe/__init__.py`](../../frappe/__init__.py)
- [`frappe/model/document.py`](../../frappe/model/document.py)
- [`frappe/model/delete_doc.py`](../../frappe/model/delete_doc.py)
- [`frappe/utils/safe_exec.py`](../../frappe/utils/safe_exec.py)

Symbols/contracts: `get_all_docs`, `Document.get_diff`, `check_if_linked`, `get_linked_docs`, `_check_if_doc_is_linked`, `_check_if_doc_is_dynamically_linked`.

Related history: [`a8a6afef18`](https://github.com/kehwar/frappe/commit/a8a6afef18), [`70697ab980`](https://github.com/kehwar/frappe/commit/70697ab980), [`317301e627`](https://github.com/kehwar/frappe/commit/317301e627), [`99f4fa87df`](https://github.com/kehwar/frappe/commit/99f4fa87df), [`4350f00f93`](https://github.com/kehwar/frappe/commit/4350f00f93), [`e5098da488`](https://github.com/kehwar/frappe/commit/e5098da488). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No dedicated helper regressions were added. Add retrieval filters/limits/dropped kwargs/list-type/permission tests, pre-save/amended/no-baseline diff cases, and static/dynamic/single/child/cancel link cases. Confirm existing delete/cancel rejection still raises.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review get_all permission contracts, Version diff shape and deletion link semantics after merges. Retire toolkit components when equivalent official helpers exist and callers have migrated.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
