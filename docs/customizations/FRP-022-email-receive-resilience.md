# FRP-022: Email-receive resilience

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Let mail polling tolerate refused connections and missing POP objects. The changes alter core EmailServer error handling; deployment-specific motivation and app-only alternatives are not documented.

## Behavior

Compared with the incorporated official base in the review snapshot:

`EmailServer.connect_pop` returns False on ConnectionRefusedError before the generic socket-error handler. IMAP connection refusal retains its existing exception behavior. POP logout checks hasattr(self, 'pop') before calling quit. `get_new_mails` catches any Exception around IMAP/POP listing and returns the collected list, normally empty, instead of propagating that error.

### Limitations and risks

Broad swallowing makes failures indistinguishable from no new messages and adds no logging/retry in that block. hasattr does not ensure pop is non-None. Other connection/logout exceptions retain their original behavior.

## Implementation and evidence

- [`frappe/email/receive.py`](../../frappe/email/receive.py)

Symbols/contracts: `EmailServer.connect`, `connect_pop`, `logout`, `get_new_mails`.

Related history: [`c31008db43`](https://github.com/kehwar/frappe/commit/c31008db43), [`c75a7985e0`](https://github.com/kehwar/frappe/commit/c75a7985e0), [`0c9d381ce9`](https://github.com/kehwar/frappe/commit/0c9d381ce9). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No targeted tests were added. Mock refused/other socket errors, missing/pop=None/logout failures, IMAP/POP listing exceptions and successful results. Verify operational monitoring can detect repeated silent polling failures.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review official retry/error-handling changes and caller interpretation of False/empty lists. Retire when upstream resilience covers required cases without concealing actionable failures.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
