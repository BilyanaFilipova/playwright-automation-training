import { test, expect } from '@playwright/test';

test('Citizen opens a request by its ID', async ({ page }) => {

  // Arrange - Test data
  const requestId = 'SR-2024-00203';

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

  // Act - Find the request by ID
  const rows = page.getByRole('row');

  const requestRow = rows.filter({
    hasText: requestId
  });

  await expect(requestRow).toHaveCount(1);

  // Open the selected request
  await requestRow.getByRole('button', {
    name: 'View Details',
    exact: true
  }).click();

  // Assert - Verify the request ID
  await expect(
    page.getByText(`Request ID: ${requestId}`, {
      exact: true
    })
  ).toBeVisible();

});