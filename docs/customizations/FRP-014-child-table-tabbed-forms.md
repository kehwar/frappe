# FRP-014: Child-table tabbed forms

- Category: product
- Status: active
- Reviewed against: [initial review snapshot](README.md#initial-review-snapshot)

## Purpose

Support tabs within expanded child-table row forms, including authoring and usable presentation. Runtime, form-builder, CSS and Cypress changes are one capability.

## Behavior

Compared with the incorporated official base in the review snapshot:

GridRowForm passes child context/DocType into Layout and handles tab selection. Layout keeps a lone child tab visible, chooses the first visible tab for child forms, and reserves URL-hash selection for regular forms. Tab code adjusts its existing buttons, adds child-DocType context, and manually updates pane classes/selection while notifying the owning form.

Form-builder Sidebar allows adding tabs to child schemas. Grid SCSS presents open row forms as a centered fixed overlay with constrained scrolling, sidebar offsets and tab styling.

### Limitations and risks

Manual switching replaces Bootstrap tab lifecycle behavior; active-link state and Geolocation/Signature redraws need regression checks. Overlay sizing needs small-screen/sidebar testing. The code also affects regular-form tab handling, so testing only child forms is insufficient.

## Implementation and evidence

- [`frappe/public/js/form_builder/components/Sidebar.vue`](../../frappe/public/js/form_builder/components/Sidebar.vue)
- [`frappe/public/js/frappe/form/grid_row_form.js`](../../frappe/public/js/frappe/form/grid_row_form.js)
- [`frappe/public/js/frappe/form/layout.js`](../../frappe/public/js/frappe/form/layout.js)
- [`frappe/public/js/frappe/form/tab.js`](../../frappe/public/js/frappe/form/tab.js)
- [`frappe/public/scss/common/grid.scss`](../../frappe/public/scss/common/grid.scss)
- [`cypress/fixtures/child_table_with_tabs.js`](../../cypress/fixtures/child_table_with_tabs.js)
- [`cypress/fixtures/doctype_with_child_table_tabs.js`](../../cypress/fixtures/doctype_with_child_table_tabs.js)
- [`cypress/integration/grid_row_form_tabs.js`](../../cypress/integration/grid_row_form_tabs.js)

Symbols/contracts: `GridRowForm`, `Layout`, `Tab`, form-builder Sidebar, grid overlay styles.

Related history: [`98fab7395c`](https://github.com/kehwar/frappe/commit/98fab7395c). These commits show implementation/history; the surviving source behavior above is authoritative.

## Verification

Added Cypress fixtures/spec cover tab visibility, switching, default selection on different rows, and editing across tabs. Run the grid_row_form_tabs.js spec with this repository's configured Frappe/Cypress test-site harness; it was not run here. Add regular-form regressions, single/hidden tabs, redraw widgets, active-link exclusivity and responsive layout checks.

Runtime/browser/Actions checks were not run during this documentation audit. Bench is unavailable in the workspace; planned checks are not passing tests. [Audit-wide validation](README.md#verification-results) records the checks actually performed.

## Upstream maintenance

This is an imported upstream PR change, not proof it is present in the incorporated official release. Reconcile future official tab support against behavior/tests, then retire redundant pieces.

Latest review uses the immutable [snapshot](README.md#initial-review-snapshot). The newer official ref was used to establish ancestry, not to certify upstream equivalents. Review this capability after integration even if its files have no conflicts; record changed contracts, verification results, or retirement/replacement here.
