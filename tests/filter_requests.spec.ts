import { test, expect } from '@playwright/test';

test('Citizen filters requests by status', async ({ page }) => {

    // Arrange - Test data
    const expectedStatus = 'Submitted';

    // Login as Citizen
    await page.goto('/login');

    await page.getByRole('button', {
        name: /Citizen/
    }).click();

    await page.getByRole('button', {
        name: 'Login',
        exact: true
    }).click();

    await expect(page).toHaveURL(/\/dashboard$/);

    // Open My Requests
    await page.getByRole('link', {
        name: 'My Requests',
        exact: true
    }).click();


    // Act - Open the Status filter

    // getByRole with the accessible name "Status" times out.
    // getByLabel("Status") targets the sortable column header
    // instead of the filter dropdown.
    // Therefore, a test ID is used to scope the combobox.
    const statusFilter = page
    .getByTestId('cs-requests-status-filter')
    .getByRole('combobox');


    await statusFilter.click();


    await page.getByRole('option', {
        name: expectedStatus,
        exact: true
    }).click();

    // Assert - Selected status
    await expect(statusFilter).toHaveText(expectedStatus);

    // Locate all data rows
    const rows = page.getByRole('row').filter({
        has: page.getByRole('cell')
    });

    // Locate the Status column
    // CSS identifies the Status column specifically.
    const statusCells = rows.locator(
        '[role="cell"][data-field="status"]'
    );

    // Wait until the filtered results are displayed
    await expect.poll(async () => {
        const statuses = await statusCells.allTextContents();

        return statuses.length > 0 &&
            statuses.every(status => status === expectedStatus);
    }).toBe(true);

    // Count rows
    const rowCount = await rows.count();

    // Extract all statuses
    const statuses = await statusCells.allTextContents();

    // Assert - Verify all returned rows
    expect(rowCount).toBeGreaterThan(0);
    expect(statuses).toHaveLength(rowCount);

    for (const status of statuses) {
        expect(status).toBe(expectedStatus);
    }

    // Print results
    console.log(`Number of filtered rows: ${rowCount}`);
    console.log(`Statuses: ${statuses.join(', ')}`);
});