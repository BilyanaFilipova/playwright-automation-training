Homework 16 – Locator Strategy

1. Preferred Locators

The preferred locators in this project are:

getByRole()

getByLabel()

getByText()

Test IDs and CSS selectors are used when a more precise locator is required.

2. Fallback Locators

2.1. Status Filter

File: tests/filter_requests.spec.ts

Locator:

page.getByTestId('cs-requests-status-filter').getByRole('combobox')

Reason:

getByRole('combobox', { name: 'Status', exact: true }) resulted in a timeout.

getByLabel('Status', { exact: true }) targeted the sortable column header instead of the filter dropdown.

The incorrect element was identified using Playwright Inspector.

The test ID scopes the locator to the correct filter component.

2.2. Title Column

File: tests/counts_request_rows.spec.ts

Locator:

rows.locator('[role="cell"][data-field="title"]')

Reason:

getByRole('cell') matches cells from all columns.

Request titles contain dynamic text.

The data-field="title" attribute identifies the required column without relying on its position.

2.3. Status Column

File: tests/filter_requests.spec.ts

Locator:

rows.locator('[role="cell"][data-field="status"]')

Reason:

getByRole('cell') matches cells from all columns.

Selecting cells by the expected status could hide incorrect filtering results.

The data-field="status" attribute identifies the Status column independently of its content.

3. Locator Improvements

The following test ID locator was replaced in two test files:

page.getByTestId('cs-prefill-citizen')

Replacement:

page.getByRole('button', { name: /Citizen/ })

Both affected tests passed after the replacement.

4. Conclusion

Role-based locators are preferred. The remaining test ID and CSS selectors have documented reasons for their use.