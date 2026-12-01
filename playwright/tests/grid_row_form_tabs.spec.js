import { test, expect } from "../support";
import child_table_with_tabs from "../fixtures/child_table_with_tabs";
import doctype_with_child_table_tabs from "../fixtures/doctype_with_child_table_tabs";

test.describe("Grid Row Form Tabs", () => {
	let table, row_form;

	test.beforeAll(async ({ admin }) => {
		await admin.insert_doc("DocType", child_table_with_tabs, true);
		await admin.insert_doc("DocType", doctype_with_child_table_tabs, true);
	});

	test.beforeEach(async ({ page, desk }) => {
		await desk.new_form(doctype_with_child_table_tabs.name);
		await desk.fill_field("title", "Test Document");
		table = page.locator('.frappe-control[data-fieldname="items"]');
		row_form = page.locator(".grid-row-open");
	});

	async function add_row() {
		await table.getByRole("button", { name: "Add Row", exact: true }).click();
	}

	async function open_row(index) {
		await table.locator(`[data-idx="${index}"] .btn-open-row`).click();
		await expect(row_form.locator(".form-area input").first()).toBeFocused();
	}

	function tab(fieldname) {
		return row_form.locator(`.form-tabs .nav-link[data-fieldname="${fieldname}"]`);
	}

	function field(fieldname) {
		return row_form.locator(`.frappe-control[data-fieldname="${fieldname}"]`);
	}

	test("shows both tabs and selects General by default", async () => {
		await add_row();
		await open_row(1);

		await expect(row_form.locator(".form-tabs-list")).toBeVisible();
		await expect(row_form.locator(".form-tabs .nav-item")).toHaveCount(2);
		await expect(tab("tab_general")).toHaveClass(/\bactive\b/);
	});

	test("switches the visible fields with the selected tab", async () => {
		await add_row();
		await open_row(1);

		await expect(field("item_name")).toBeVisible();
		await expect(field("quantity")).toBeVisible();
		await tab("tab_details").click();

		await expect(tab("tab_details")).toHaveClass(/\bactive\b/);
		await expect(tab("tab_general")).not.toHaveClass(/\bactive\b/);
		await expect(field("item_name")).toBeHidden();
		await expect(field("description")).toBeVisible();
		await expect(field("notes")).toBeVisible();
	});

	test("starts a different row on General", async () => {
		await add_row();
		await add_row();
		await open_row(1);
		await tab("tab_details").click();
		await expect(tab("tab_details")).toHaveClass(/\bactive\b/);
		await row_form.locator(".grid-collapse-row").click();

		await open_row(2);
		await expect(tab("tab_general")).toHaveClass(/\bactive\b/);
	});

	test("keeps entered values when switching tabs", async () => {
		await add_row();
		await open_row(1);
		await field("item_name").locator("input").fill("Test Item");
		await field("quantity").locator("input").fill("10");

		await tab("tab_details").click();
		await field("description").locator("textarea").fill("This is a test description");
		await field("notes").locator("input").fill("Some notes here");

		await tab("tab_general").click();
		await expect(field("item_name").locator("input")).toHaveValue("Test Item");
		await expect(field("quantity").locator("input")).toHaveValue("10");
		await tab("tab_details").click();
		await expect(field("description").locator("textarea")).toHaveValue("This is a test description");
		await expect(field("notes").locator("input")).toHaveValue("Some notes here");
	});
});
