# FRP-028: Skill-review tooling configuration

- Category: automation
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Select skills for review and keep generated review artifacts out of commits. The fork-specific inventory is configuration for an external review tool, not a product feature.

## Behavior

Compared with the incorporated official base in the review snapshot:

Tracked docs/skills-review/skills.yaml records ten historical .github/skills paths with eight enabled reviews and skill-creator/skill-reviewer disabled. .gitignore ignores docs/skills-review/, suppressing new generated artifacts while the existing tracked inventory remains versioned.

Inventory paths reflect the older layout; the surviving in-repo library is now under .agents/skills with namespaced names. No review-generator script survives as tracked code in this snapshot.

### Limitations and risks

Treat the inventory as stale configuration requiring reconciliation, not proof that ten skills exist or were reviewed. The generator referenced in its header must be supplied externally (related provisioning: FRP-029). Ignoring a directory does not untrack existing files.

## Implementation and evidence

- [`docs/skills-review/skills.yaml`](../../docs/skills-review/skills.yaml)
- [`.gitignore`](../../.gitignore)

Symbols/contracts: Skill entries' path/enabled fields; docs/skills-review ignore rule.

Related history: [`2ec108c56f`](https://github.com/kehwar/frappe/commit/2ec108c56f), [`5807d7c50e`](https://github.com/kehwar/frappe/commit/5807d7c50e), [`58c7e23efe`](https://github.com/kehwar/frappe/commit/58c7e23efe), [`e68da57658`](https://github.com/kehwar/frappe/commit/e68da57658). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Read inventory and compared it with the surviving skill layout. No reviews were generated. Before invoking a trusted review tool, reconcile paths/names and supported flags; confirm new reviews are ignored and skills.yaml remains tracked.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Update inventory when library layout changes and record actual review outcomes separately from enabled flags. Retire if the external review workflow is no longer used.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
