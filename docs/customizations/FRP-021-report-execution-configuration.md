# FRP-021: Report execution and configuration

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Keep prepared-report enablement explicit, carry report configuration through imports, render prepared results in the owner's language, and avoid inappropriate metadata match filtering. These are the approved report-management umbrella; changes touch core report paths.

## Behavior

Compared with the incorporated official base in the review snapshot:

`enable_prepared_report(report, site)` returns immediately, disabling its automatic enablement side effect; the slow-report timer still exists and prepared reports explicitly enabled remain supported.

Report import ignore_values no longer includes prepared_report, so imported values are not preserved as site-only settings. Historical commit 967cc3ab6c also removed the export reset, but current `Report.before_export` still sets doc.prepared_report = 0: export preservation did not survive later integration and is not active.

Prepared `generate_report` calls `frappe.set_user_lang(instance.owner)` before execution. `get_user_match_filters` skips DocType. The source uses `dt in ('DocType')`, a string membership expression rather than a singleton tuple, so substrings can also match.

### Limitations and risks

No language restoration is added; worker context cleanup must handle it. Disabling automatic enablement can leave slow reports synchronous. Import and export settings are asymmetric at this snapshot. Excluding metadata match conditions changes filtering, not all report authorization. The string-membership guard needs non-DocType edge tests.

## Implementation and evidence

- [`frappe/core/doctype/report/report.py`](../../frappe/core/doctype/report/report.py)
- [`frappe/modules/import_file.py`](../../frappe/modules/import_file.py)
- [`frappe/core/doctype/prepared_report/prepared_report.py`](../../frappe/core/doctype/prepared_report/prepared_report.py)
- [`frappe/desk/query_report.py`](../../frappe/desk/query_report.py)

Symbols/contracts: `enable_prepared_report`, `Report.before_export`, `ignore_values`, `generate_report`, `get_user_match_filters`.

Related history: [`9a4f6da4ae`](https://github.com/kehwar/frappe/commit/9a4f6da4ae), [`967cc3ab6c`](https://github.com/kehwar/frappe/commit/967cc3ab6c), [`35f896f320`](https://github.com/kehwar/frappe/commit/35f896f320), [`f372c4dd35`](https://github.com/kehwar/frappe/commit/f372c4dd35), [`1f50546b89`](https://github.com/kehwar/frappe/commit/1f50546b89). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add slow-report auto-enable suppression, explicitly enabled execution, import/export round trips, owner-language output and worker-language isolation, plus DocType/substring/unrelated match-filter cases. Historical commit intent is not a passing export test.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Recheck actual import/export code after every integration rather than relying on commit titles. Retire components when official report configuration/language/filter policies meet requirements.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
