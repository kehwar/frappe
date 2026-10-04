# FRP-002: Workflow customization

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Let apps control available transitions, transition side effects, condition evaluation, and workflow-action email routing, while making Workflow Action records easier to inspect. The official base lacks the added extension points; list/filter improvements are supporting workflow-management UI.

## Behavior

Compared with the incorporated official base in the review snapshot:

`filter_workflow_transitions` callbacks receive `doc`, `transitions`, and `workflow`; a non-None return replaces the current transition list. Workflow condition globals can be extended through `workflow_safe_eval_globals`.

`apply_workflow` sets `doc.flags.in_workflow_transition = True` and invokes `before_transition(transition=...)` before changing state. For synchronous transitions, `after_transition(transition=...)` runs after persistence and the workflow comment. Queued background submission returns before the comment and after-transition hook; its worker submits directly without that hook.

`has_workflow_action_permission` filters already-eligible workflow-action email recipients with `user`, `transition`, and `doc`. It does not veto transition execution or restrict Workflow Action record creation/access.

Workflow Action schema exposes workflow state and adds list columns/standard filters for status, references, and completed-by.

### Limitations and risks

The transition flag is not explicitly cleared in the changed flow. Filtering hooks are trusted and can replace, not just reduce, transitions; the email-recipient hook in this path only reduces candidates. Added globals expand evaluation privileges. An after-transition error occurs after save work, requiring normal transaction handling.

## Implementation and evidence

- [`frappe/model/workflow.py`](../../frappe/model/workflow.py)
- [`frappe/workflow/doctype/workflow_action/workflow_action.py`](../../frappe/workflow/doctype/workflow_action/workflow_action.py)
- [`frappe/workflow/doctype/workflow_action/workflow_action.json`](../../frappe/workflow/doctype/workflow_action/workflow_action.json)
- [`frappe/hooks.py`](../../frappe/hooks.py)
- [`hooks.md`](../../hooks.md)

Symbols/contracts: `get_transitions`, `get_workflow_safe_globals`, `apply_workflow`, `get_users_next_action_data`, and Workflow Action fields.

Related history: [`b8ca5999a2`](https://github.com/kehwar/frappe/commit/b8ca5999a2), [`2544857800`](https://github.com/kehwar/frappe/commit/2544857800), [`f51b847981`](https://github.com/kehwar/frappe/commit/f51b847981), [`273a253091`](https://github.com/kehwar/frappe/commit/273a253091), [`2b47879a42`](https://github.com/kehwar/frappe/commit/2b47879a42), [`462837d58e`](https://github.com/kehwar/frappe/commit/462837d58e). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

No dedicated workflow-hook regression additions were identified. Add tests for None/replacement filtering, handler order/context, flag lifetime, synchronous/queued submission, multiple recipient hooks versus execution/record authorization, condition globals, errors and rollback; inspect the changed Action columns on a test site. Server Script event plumbing is tracked by FRP-004.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review transition validation, save timing, approver derivation, and Action schema after merges. Retire components when official hooks/UI cover their use cases; keep them within this one workflow record.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
