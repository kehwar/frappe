# FRP-019: File delivery customization

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Separate user-facing filenames from collision-safe storage names and provide an asset-style response. Both are approved under file delivery; the asset response is independently usable. File storage/download internals own filename handling; no detailed app-only alternative analysis is recorded.

## Behavior

Compared with the incorporated official base in the review snapshot:

File schema adds hidden/read-only display_name and a generated type annotation. During non-overwrite writes of new private files, when generated storage file_name differs, display_name captures the previous cleaned filename. `handler.download_file` uses display_name or file_name instead of basename(file_url).

`download_private_file` supplies the preferred name to `send_private_file(path, display_name=None)`. Its Werkzeug branch always passes download_name, for inline as well as attachment delivery; without a supplied name it falls back to the stored basename. The X-Accel-Redirect branch is unchanged and does not use display_name.

Response type `asset` uses `as_asset`: response MIME type comes from content_type, guessed filename, or application/unknown; body comes from filecontent. Unlike download/as_raw it adds no Content-Disposition.

### Limitations and risks

This does not rename existing files or guarantee every private write gains display_name; deduplicated/overwrite/public paths differ. The File field is not listed in field_order in this snapshot. Test migration/schema availability rather than assuming visibility. Asset responses do not perform file authorization themselves. Header encoding, unsafe names and proxy branches need checks.

## Implementation and evidence

- [`frappe/core/doctype/file/file.json`](../../frappe/core/doctype/file/file.json)
- [`frappe/core/doctype/file/file.py`](../../frappe/core/doctype/file/file.py)
- [`frappe/handler.py`](../../frappe/handler.py)
- [`frappe/utils/response.py`](../../frappe/utils/response.py)

Symbols/contracts: `File.save_file` filename generation, `download_file`, `download_private_file`, `send_private_file`, `build_response`, `as_asset`.

Related history: [`189c6caa28`](https://github.com/kehwar/frappe/commit/189c6caa28), [`1cea4e517d`](https://github.com/kehwar/frappe/commit/1cea4e517d), [`6403c22fa9`](https://github.com/kehwar/frappe/commit/6403c22fa9), [`f20365e59a`](https://github.com/kehwar/frappe/commit/f20365e59a), [`52f1039ac6`](https://github.com/kehwar/frappe/commit/52f1039ac6), [`659b15ce17`](https://github.com/kehwar/frappe/commit/659b15ce17). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Add colliding/private/public/overwrite/deduplicated file cases, preferred/fallback names, Unicode/header handling, inline/attachment behavior, proxy behavior and unauthorized downloads. Test asset MIME fallback/body and absence of attachment headers on an isolated request.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review File schema generation, write/dedup paths, Werkzeug changes and reverse-proxy behavior. Retire components when official file delivery meets the consumer contracts.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
