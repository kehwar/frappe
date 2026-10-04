# FRP-003: Client/Server Script management

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Manage scripts with readable titles and title-derived identifiers, and support SQL authoring modes. Both script types previously used prompted names. Changing their core schemas/naming and editor mappings avoids replacing those internal implementations; detailed app-only alternatives were not documented.

## Behavior

Compared with the incorporated official base in the review snapshot:

Client and Server Script add `title`, title-based link display, and custom autoname methods using `append_number_if_name_exists` when no name is present. JSON naming settings use hash/random, but the controller's autoname method implements title-derived naming. Server Script title is required; Client Script title is not marked required. Client Script explicitly allows renaming.

Code controls add exact `SQL` and `MySQL` option mappings to Ace modes. Client Script schema also carries grid-page/row-format metadata changes.

### Limitations and risks

Titles are not evidence of stable references or automatic renaming on title edit. Existing Server Scripts may need title population before validation. Blank Client Script titles, duplicate titles, existing explicit names, import/export, and rename consumers require checks. Editor modes do not validate SQL or add database execution.

## Implementation and evidence

- [`frappe/custom/doctype/client_script/client_script.json`](../../frappe/custom/doctype/client_script/client_script.json)
- [`frappe/custom/doctype/client_script/client_script.py`](../../frappe/custom/doctype/client_script/client_script.py)
- [`frappe/core/doctype/server_script/server_script.json`](../../frappe/core/doctype/server_script/server_script.json)
- [`frappe/core/doctype/server_script/server_script.py`](../../frappe/core/doctype/server_script/server_script.py)
- [`frappe/core/doctype/server_script/test_server_script.py`](../../frappe/core/doctype/server_script/test_server_script.py)
- [`frappe/public/js/frappe/form/controls/code.js`](../../frappe/public/js/frappe/form/controls/code.js)

Symbols/contracts: `ClientScript.autoname`, `ServerScript.autoname`, script title/naming schema, Code-control language map.

Related history: [`562768852d`](https://github.com/kehwar/frappe/commit/562768852d), [`f2a31f1df4`](https://github.com/kehwar/frappe/commit/f2a31f1df4), [`77ce65f4a9`](https://github.com/kehwar/frappe/commit/77ce65f4a9), [`930e3aed98`](https://github.com/kehwar/frappe/commit/930e3aed98), [`853bb604f0`](https://github.com/kehwar/frappe/commit/853bb604f0). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Server Script fixtures/tests were updated with titles; this is not comprehensive naming coverage. In a disposable Bench site, run `bench --site <test-site> run-tests --app frappe --module frappe.core.doctype.server_script.test_server_script`. Add focused Client/Server naming, collision, blank-title, migration and rename tests; verify both editor modes in the browser.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Check official script naming/title changes, legacy data compatibility, and Ace mode availability. Retire only after consumers and existing records work with equivalent official behavior.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
