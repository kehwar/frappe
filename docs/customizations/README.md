# Frappe customization registry

Use this registry when changing fork behavior or reviewing preservation after an upstream merge. Each stable ID describes one capability, including its implementation, history, risks and verification gaps. Keep related components together; shared files alone do not make capabilities identical.

The entries are authoritative here, inside the Frappe fork. ERPNext's consuming policies belong in its [own registry](https://github.com/kehwar/erpnext/tree/b93dd219f1/docs/customizations).

## Initial review snapshot

- Fork: `https://github.com/kehwar/frappe.git`, branch `custom`.
- Audited custom tip: `853bb604f079c79d628ba617f9d4b3b502b0a626` (also cached `origin/custom`).
- Incorporated official base / local `version-15`: `7abafc4824ec8d71e9127df965e54913bb41a870` (**15.103.3**).
- Cached `upstream/version-15`: `0b282e81ef30a7f6b8ff376ca8eacf9fb9f28f05` (**15.121.3**).
- Comparison: the unique merge base above → audited custom tip. The cached newer upstream ref has **1,517 commits absent from custom**; these entries do not claim that those releases are integrated.
- This documentation pass did not fetch, switch branches, merge, commit or push. The audit excludes the new registry and README link, and started with clean parent/Frappe working trees. Cached refs are not a live remote-freshness guarantee.

Reproduce the audit inside this fork with immutable refs:

```bash
git diff --name-status 7abafc4824ec8d71e9127df965e54913bb41a870 853bb604f079c79d628ba617f9d4b3b502b0a626
git log --reverse --format='%h %s' 0b282e81ef30a7f6b8ff376ca8eacf9fb9f28f05..853bb604f079c79d628ba617f9d4b3b502b0a626
```

Current source establishes behavior; commit titles record possible intent. Newer official equivalents were not comprehensively audited. Status `active` means a net fork difference survives at this snapshot, not that it is tested or absent from every newer release.

## Product capabilities

| ID | Capability | Status |
| --- | --- | --- |
| FRP-001 | [Query-based document permissions](FRP-001-query-based-document-permissions.md) | active |
| FRP-002 | [Workflow customization](FRP-002-workflow-customization.md) | active |
| FRP-003 | [Client/Server Script management](FRP-003-script-management.md) | active |
| FRP-004 | [Expanded script event handling](FRP-004-script-event-handling.md) | active |
| FRP-005 | [Safe-execution extensibility](FRP-005-safe-execution-extensibility.md) | active |
| FRP-006 | [Function postprocessing hooks](FRP-006-function-postprocessing-hooks.md) | active |
| FRP-007 | [Additional application boot data](FRP-007-additional-boot-data.md) | active |
| FRP-008 | [Application user-cache clearing](FRP-008-user-cache-clearing.md) | active |
| FRP-009 | [Custom authentication precedence](FRP-009-authentication-precedence.md) | active |
| FRP-010 | [Realtime authentication routing](FRP-010-realtime-authentication-routing.md) | active |
| FRP-011 | [Virtual DocType compatibility](FRP-011-virtual-doctype-compatibility.md) | active |
| FRP-012 | [Relaxed field customization](FRP-012-relaxed-field-customization.md) | active |
| FRP-013 | [Custom-field isolation](FRP-013-custom-field-isolation.md) | active |
| FRP-014 | [Child-table tabbed forms](FRP-014-child-table-tabbed-forms.md) | active |
| FRP-015 | [Client-script runtime utilities](FRP-015-client-script-runtime-utilities.md) | active |
| FRP-016 | [Field-directed messages, errors and alerts](FRP-016-field-directed-messages.md) | active |
| FRP-017 | [Document query and inspection helpers](FRP-017-document-query-inspection.md) | active |
| FRP-018 | [Timezone conversion utilities](FRP-018-timezone-conversion.md) | active |
| FRP-019 | [File delivery customization](FRP-019-file-delivery.md) | active |
| FRP-020 | [Internal HTML anchor preservation](FRP-020-internal-html-anchors.md) | active |
| FRP-021 | [Report execution and configuration](FRP-021-report-execution-configuration.md) | active |
| FRP-022 | [Email-receive resilience](FRP-022-email-receive-resilience.md) | active |
| FRP-023 | [Requestless HTTP-method validation](FRP-023-requestless-http-method-validation.md) | active |
| FRP-024 | [Scheduled-job Start status](FRP-024-scheduled-job-start-status.md) | active |
| FRP-025 | [Typst API annotation accommodation](FRP-025-typst-api-annotations.md) | active |
| FRP-031 | [Low-level error-log suppression](FRP-031-low-level-error-log-suppression.md) | active |

## Test infrastructure

| ID | Capability | Status |
| --- | --- | --- |
| FRP-026 | [Test-runner file-path support](FRP-026-test-runner-file-paths.md) | active |

## Automation and agent maintenance

| ID | Capability | Status |
| --- | --- | --- |
| FRP-027 | [Agent guidance library](FRP-027-agent-guidance-library.md) | active |
| FRP-028 | [Skill-review tooling configuration](FRP-028-skill-review-configuration.md) | active |
| FRP-029 | [Agent skills provisioning](FRP-029-agent-skills-provisioning.md) | active |
| FRP-030 | [Upstream automation removal](FRP-030-upstream-automation-removal.md) | active |

## Diff coverage

All **149 net changed paths** are mapped by the entries' implementation sections, including shared files and supporting generated/type/schema/formatting changes.

- FRP-027 covers all **69 files** under `.agents/skills/` (seven skills and their references), plus the packaged testing skill archive.
- FRP-030 lists all **14 deleted workflows**, linked to their official-base definitions.
- Shared hunks are separated by contract: `frappe/__init__.py` (FRP-016/017), `document.py` (FRP-001/004/017), `safe_exec.py` (FRP-005/017/018), `data.py` (FRP-018/020), `handler.py` (FRP-019/023), and `.gitignore` (FRP-028/029).
- Workflow declarations/documentation in `frappe/hooks.py` and `hooks.md` support FRP-002/005. Script schema/tests support FRP-003/004; Customize Form supports FRP-012/013.
- Import reformatting, JSON metadata and generated type adjustments stay with the capabilities whose files they support. Removed/migrated agent documents without a surviving net change remain historical context in FRP-027.
- The multiple-assignment feature was reverted and has no surviving net difference; it receives no active entry. FRP-031's optional lock-timeout suppression was also removed. FRP-021 explicitly records that historical prepared-report export preservation is absent from current source.

## Verification results

Performed during this documentation audit:

- Read net diffs and relevant implementation/caller/test/history context.
- Compared source-path coverage with the immutable 149-path net diff.
- Independently reviewed all 31 entries against source/callers and corrected scope, signature and failure-path claims.
- Checked registry IDs/categories/statuses, source links, local links/anchors, and commit existence/ancestry.
- Checked whitespace and confirmed only registry files and the discovery link were added/changed.

Runtime, browser, Cypress and GitHub Actions checks were **not run**. Bench is unavailable in this workspace. Each entry separates existing test evidence from planned checks; run Bench commands from a prepared Bench directory on a disposable test site. Static documentation checks do not establish security or runtime correctness.

Priority verification areas are record permissions/rollback (FRP-001), privileged globals/auth (FRP-002/005/009), virtual-controller validation/navigation (FRP-011), destructive field isolation (FRP-013), shared form tabs (FRP-014), and silent email/logging failure paths (FRP-022/031).

## Maintenance lifecycle

After upstream integration, inspect every active entry even where Git reports no conflict. Follow its implementation links, recheck contracts and run the listed checks in an appropriate test environment. Completion means every entry is recorded as preserved, changed, upstreamed, retired or requiring a decision, with reviewed commit hashes and actual verification results.

Keep stable IDs and historical records. Extend the existing entry for another component of the same capability. For retirement, set status to `upstreamed` or `retired` and record why, the replacement, and the relevant commits. Publish/commit changes only when authorized.
