# FRP-027: Agent guidance library

- Category: automation
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Keep fork-aware guidance for coding agents in the package. This is documentation/tooling maintenance, not a runtime product extension; migration, namespacing and removal of stale guidance are part of the capability.

## Behavior

Compared with the incorporated official base in the review snapshot:

The active .agents/skills library has seven namespaced skills: assignments, background jobs, Bench commands, CI, hooks, permissions and workflows, with their reference files. frappe-tests-expert.skill is a ZIP-packaged testing skill containing SKILL.md plus examples/test-patterns references; it is not an installed executable test suite.

Historical instruction/skill migrations and removed schema/report/test-runner documentation do not establish additional active skills. The net diff contains the surviving library/archive, not those removed sources.

### Limitations and risks

Guidance is advisory and may be stale relative to the fork or official branch. Library discovery depends on the agent harness; the ZIP archive is not automatically loaded merely by being present. References to external skills or toolchains must be verified before execution.

## Implementation and evidence

- [`.agents/skills/`](../../.agents/skills/)
- [`frappe-tests-expert.skill`](../../frappe-tests-expert.skill)

Symbols/contracts: Seven skill frontmatters and their references; archive `frappe-tests-expert/SKILL.md`, `references/examples.md`, `references/test-patterns.md`.

Related history: [`f2a03bf0b0`](https://github.com/kehwar/frappe/commit/f2a03bf0b0), [`eeb97b72aa`](https://github.com/kehwar/frappe/commit/eeb97b72aa), [`91ec53920f`](https://github.com/kehwar/frappe/commit/91ec53920f), [`3a6a9ec895`](https://github.com/kehwar/frappe/commit/3a6a9ec895), [`464bbbf0fe`](https://github.com/kehwar/frappe/commit/464bbbf0fe), [`d4f60cdfbf`](https://github.com/kehwar/frappe/commit/d4f60cdfbf), [`5961b131f4`](https://github.com/kehwar/frappe/commit/5961b131f4), [`1c59d4994f`](https://github.com/kehwar/frappe/commit/1c59d4994f), [`8f8de18ada`](https://github.com/kehwar/frappe/commit/8f8de18ada), [`f1cac5efad`](https://github.com/kehwar/frappe/commit/f1cac5efad), [`836b9db29e`](https://github.com/kehwar/frappe/commit/836b9db29e), [`33a818ff42`](https://github.com/kehwar/frappe/commit/33a818ff42), [`ac7df5780d`](https://github.com/kehwar/frappe/commit/ac7df5780d), [`bda5065dbb`](https://github.com/kehwar/frappe/commit/bda5065dbb), [`2a6f9c02c4`](https://github.com/kehwar/frappe/commit/2a6f9c02c4). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Inspected skill frontmatters and archive members; no agent-discovery or command execution was performed. Check each skill's current code/API references, relative Markdown links and frontmatter identity; use a ZIP reader for archive links. Run examples only in disposable environments with their prerequisites.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

After code/API changes, revalidate guidance independently of whether its files conflict. Retire stale material or replace it with maintained guidance while preserving this record's lifecycle.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
