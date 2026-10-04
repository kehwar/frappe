# FRP-004: Expanded script event handling

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Expose lifecycle context to database-managed Server Scripts and let client handlers apply across DocTypes, reducing the need for monkey patching or repeated per-DocType registration.

## Behavior

Compared with the incorporated official base in the review snapshot:

Server Script schema and EVENT_MAP add Before Naming, After Validate, Before/After Change, Before Export/Import, and Before/After Workflow Transition. `Document.run_method` forwards keyword arguments as local variables through `run_server_script_for_doc_event` and `ServerScript.execute_doc`.

`before_save` maps to After Validate; the existing `validate` mapping remains Before Save. Before Change tests use `db_set`, not ordinary save. Mapping an event does not establish that every operation emits it.

Client ScriptManager prepends handlers registered under `frappe.ui.form.handlers['*'][event_name]` to DocType-specific new-style handlers.

### Limitations and risks

Server locals are constructed as `{'doc': doc, **local_vars}`, so an incoming `doc` key can replace the supplied document binding. Workflow transition emission depends on FRP-002. Wildcard client handlers affect every applicable dispatch, including child events; consumer recursion and order need testing.

## Implementation and evidence

- [`frappe/core/doctype/server_script/server_script.json`](../../frappe/core/doctype/server_script/server_script.json)
- [`frappe/core/doctype/server_script/server_script.py`](../../frappe/core/doctype/server_script/server_script.py)
- [`frappe/core/doctype/server_script/server_script_utils.py`](../../frappe/core/doctype/server_script/server_script_utils.py)
- [`frappe/core/doctype/server_script/test_server_script.py`](../../frappe/core/doctype/server_script/test_server_script.py)
- [`frappe/model/document.py`](../../frappe/model/document.py)
- [`frappe/public/js/frappe/form/script_manager.js`](../../frappe/public/js/frappe/form/script_manager.js)

Symbols/contracts: `EVENT_MAP`, `run_server_script_for_doc_event`, `ServerScript.execute_doc`, `Document.run_method`, `ScriptManager.get_handlers`.

Related history: [`788427cec7`](https://github.com/kehwar/frappe/commit/788427cec7), [`de6a7a6545`](https://github.com/kehwar/frappe/commit/de6a7a6545), [`5eea99f574`](https://github.com/kehwar/frappe/commit/5eea99f574), [`853bb604f0`](https://github.com/kehwar/frappe/commit/853bb604f0). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Added Server Script tests cover before naming, on-change, before-change, and before-save behavior; export/import/workflow choices and wildcard dispatch are not comprehensively covered by the additions. Run `bench --site <test-site> run-tests --app frappe --module frappe.core.doctype.server_script.test_server_script` on a disposable site. Add local-variable and wildcard-order regressions.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review event mappings, actual emission sites, and argument contracts after merges. Preserve the distinction between expanded event handling here and script identity/editor support in FRP-003.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
