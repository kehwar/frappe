# FRP-001: Query-based document permissions

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Apply app-defined record-level conditions consistently to document access and persisted writes, rather than only list filtering. This needs integration with core permission and persistence paths; the precise reasons other supported app hooks were insufficient are not recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

Read/select checks combine DocType and wildcard `permission_query_conditions`, including Permission Query Server Scripts, with AND. Administrator and virtual DocTypes bypass the added read check. A document admitted by the explicit share fallback returns before the read-condition check; list queries also OR in shared documents.

`write_permission_query_conditions` callbacks receive `user`, `doctype`, and `ptype`. Existing documents are checked for write/create/submit/cancel/delete; create/submit/cancel/delete also check write conditions. Parent permissions are rechecked after parent/child persistence; conditions registered for child DocTypes are not independently enforced. This is transaction-level rejection, not a verified selective rollback API.

### Limitations and risks

Read hook/script failures are skipped, and absent/empty conditions allow access; SQL execution failures deny read access. Write callback/query errors propagate. Post-write rejection relies on caller transaction handling: callers that catch errors must roll back appropriately. New-document gating, ignore-permission flags, shared records, virtual/single DocTypes, and non-MariaDB SQL need explicit coverage. The write helper's deletion comment is not proof of all delete-path coverage.

## Implementation and evidence

- [`frappe/permissions.py`](../../frappe/permissions.py)
- [`frappe/model/document.py`](../../frappe/model/document.py)
- [`frappe/model/db_query.py`](../../frappe/model/db_query.py)

Symbols/contracts: `has_permission`, `check_permission_query_conditions_for_doc`, `check_write_permission_query_conditions`, `Document.insert`, `Document._save`, `DatabaseQuery.build_match_conditions`.

Related history: [`8845ebd2d3`](https://github.com/kehwar/frappe/commit/8845ebd2d3), [`c5214dc1b9`](https://github.com/kehwar/frappe/commit/c5214dc1b9), [`bbc56f6841`](https://github.com/kehwar/frappe/commit/bbc56f6841), [`af65125753`](https://github.com/kehwar/frappe/commit/af65125753), [`275992a87c`](https://github.com/kehwar/frappe/commit/275992a87c), [`51cfd81305`](https://github.com/kehwar/frappe/commit/51cfd81305), [`7631209445`](https://github.com/kehwar/frappe/commit/7631209445). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted regression additions for these contracts were identified in the fork diff. Add user/Administrator/shared/virtual cases, AND combinations, failed hooks/SQL, pre/post-write state changes, new records, deletion, and rollback tests. Existing framework permission tests alone do not prove these contracts.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

After merges, trace permission call order and persistence timing even without conflicts. Retire only when official record-level access/write extension points preserve the required policies and transaction behavior.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
