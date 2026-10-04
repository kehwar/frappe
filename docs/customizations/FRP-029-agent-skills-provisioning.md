# FRP-029: Agent skills provisioning

- Category: automation
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Provision shared external skills for Copilot/agent sessions without committing copied resources into the fork. This is distinct from the versioned guidance library (FRP-027).

## Behavior

Compared with the incorporated official base in the review snapshot:

The Copilot Setup Steps workflow runs on workflow_dispatch and pushes/PRs changing its own file. Its read-only job checks out the fork, clones https://github.com/kehwar/skills.git into /tmp/skills-repo, copies skills/* into .github/skills/, then deletes the clone. .gitignore excludes copied .github/skills/.

### Limitations and risks

The external clone is unpinned and can change independently; its scripts/guidance should be trusted before use. Copying files alone does not prove agent discovery. Workflow triggers do not run on arbitrary application changes. Network, source layout and existing target contents can affect provisioning.

## Implementation and evidence

- [`.github/workflows/copilot-setup-steps.yml`](../../.github/workflows/copilot-setup-steps.yml)
- [`.gitignore`](../../.gitignore)

Symbols/contracts: `copilot-setup-steps` job and .github/skills ignore rule.

Related history: [`243867b809`](https://github.com/kehwar/frappe/commit/243867b809), [`68b6e59137`](https://github.com/kehwar/frappe/commit/68b6e59137). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Static review only; the workflow was not dispatched and external skills were not fetched. Validate workflow syntax, external layout and target discovery in an isolated session; verify copied files stay ignored. Consider pinning the external revision as a separate authorized change.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Review action versions, agent discovery paths, external repository trust and layout. Retire if provisioning moves to a maintained replacement.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
