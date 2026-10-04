# FRP-030: Upstream automation removal

- Category: automation
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Prevent upstream release, repository-management and CI workflows from running unchanged in the personal fork. This is deliberate operational policy; removal also reduces automated regression coverage.

## Behavior

Compared with the incorporated official base in the review snapshot:

Fourteen upstream workflow files are absent relative to the incorporated base. Their removal covers release/backport/translation/assets automation, label/lock maintenance, lint/pre-commit and server/UI/MariaDB tests. Copilot setup remains as separate fork automation (FRP-029).

### Limitations and risks

Removed server/UI/lint workflows no longer supply fork validation. Official README badges point to upstream Actions and are not evidence of this fork's CI. Decide on appropriate replacement checks before relying on automated release/merge safety.

## Implementation and evidence

- [`.github/workflows/backport.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/backport.yml) — removed; link shows the official-base definition.
- [`.github/workflows/create-release.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/create-release.yml) — removed; link shows the official-base definition.
- [`.github/workflows/generate-pot-file.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/generate-pot-file.yml) — removed; link shows the official-base definition.
- [`.github/workflows/initiate_release.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/initiate_release.yml) — removed; link shows the official-base definition.
- [`.github/workflows/labeller.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/labeller.yml) — removed; link shows the official-base definition.
- [`.github/workflows/linters.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/linters.yml) — removed; link shows the official-base definition.
- [`.github/workflows/lock.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/lock.yml) — removed; link shows the official-base definition.
- [`.github/workflows/on_release.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/on_release.yml) — removed; link shows the official-base definition.
- [`.github/workflows/patch-mariadb-tests.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/patch-mariadb-tests.yml) — removed; link shows the official-base definition.
- [`.github/workflows/pre-commit.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/pre-commit.yml) — removed; link shows the official-base definition.
- [`.github/workflows/publish-assets-develop.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/publish-assets-develop.yml) — removed; link shows the official-base definition.
- [`.github/workflows/release_notes.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/release_notes.yml) — removed; link shows the official-base definition.
- [`.github/workflows/server-tests.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/server-tests.yml) — removed; link shows the official-base definition.
- [`.github/workflows/ui-tests.yml`](https://github.com/frappe/frappe/blob/7abafc4824ec8d71e9127df965e54913bb41a870/.github/workflows/ui-tests.yml) — removed; link shows the official-base definition.

Symbols/contracts: Deleted workflow definitions, viewable at the incorporated official base.

Related history: [`bcf4e8b8c8`](https://github.com/kehwar/frappe/commit/bcf4e8b8c8), [`d2fcc31ab9`](https://github.com/kehwar/frappe/commit/d2fcc31ab9), [`9f83bbc594`](https://github.com/kehwar/frappe/commit/9f83bbc594). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Compared deleted files with the official base; no Actions were run. After every integration, enumerate .github/workflows and confirm which restored/new workflows should execute. Run needed checks explicitly in a prepared test environment.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

Preserve intentional removals across merges, including newly introduced upstream workflows. Retire this policy when fork-safe replacements or intentional adoption of upstream automation is approved.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
