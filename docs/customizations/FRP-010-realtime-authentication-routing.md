# FRP-010: Realtime authentication routing

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Route realtime authentication requests to a configured backend, useful where browser origin is not the backend address. The commit calls this a development API override.

## Behavior

Compared with the incorporated official base in the review snapshot:

`realtime/utils.js` loads config and builds URLs from `conf.socketio_auth_url ?? socket.request.headers.origin`, then appends the requested path. The official base always uses the request origin.

### Limitations and risks

The override applies to all consumers of this URL helper, not just one named endpoint. It is not validation or sanitization of the URL. The configuration loader copies only truthy values, so empty/null configuration values do not override the origin fallback. The module loads configuration at require time.

## Implementation and evidence

- [`realtime/utils.js`](../../realtime/utils.js)
- [`node_utils.js`](../../node_utils.js) — unchanged configuration-loader dependency.

Symbols/contracts: `get_url`, `socketio_auth_url`.

Related history: [`57079891f6`](https://github.com/kehwar/frappe/commit/57079891f6). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No tests were added. Add configured/unset/null/empty values, path joining, and request origin cases. In a disposable realtime deployment, verify session authentication reaches the intended trusted endpoint.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Check realtime config loading and helper consumers after merges. Retire when supported upstream routing options satisfy the deployment.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
