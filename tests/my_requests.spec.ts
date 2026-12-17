import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';


test('Citizen opens a request by its ID', async ({ page }) => {

    // Arrange - Test data
    const requestId = 'SR-2024-00203';

    // Arrange - Login as Citizen
    await loginAs(page, 'Citizen');

    // Act - Open My Requests
    await page.getByRole('link', { name: 'My Requests', exact: true }).click();

    // Act - Search for the request by ID
    await page.getByPlaceholder('Search requests', { exact: true }).fill(requestId);

    // Act - Find the request row
    const rows = page.getByRole('row');
    const requestRow = rows.filter({ hasText: requestId });

    // Assert - Exactly one matching request is displayed
    await expect(requestRow).toHaveCount(1);

    // Act - Open the selected request
    await requestRow.getByRole('button', { name: 'View Details', exact: true }).click();

    // Assert - Verify the request ID
    await expect(page.getByText(`Request ID: ${requestId}`, { exact: true })).toBeVisible();

});