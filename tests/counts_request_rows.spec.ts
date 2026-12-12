import { test, expect } from '@playwright/test';



test('Citizen counts request rows and prints titles', async ({ page }) => {

  // Arrange - Login as Citizen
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

  // Locate data rows
  const rows = page.getByRole('row').filter({
    has: page.getByRole('cell')
  });

  // Locate title cells
  // CSS is used to identify the Title column.
  const titleCells = rows.locator(
    '[role="cell"][data-field="title"]'
  );

  // Wait for request data to load
  await expect(rows.first()).toBeVisible();

  // Count rows
  const rowCount = await rows.count();

  // Extract all rendered titles
  const titles = await titleCells.allTextContents();

  // Print results
  console.log(`Number of rows: ${rowCount}`);

  titles.forEach((title, index) => {
    console.log(`${index + 1}. ${title}`);
  });

  // Assert
  expect(rowCount).toBeGreaterThan(0);
  expect(titles).toHaveLength(rowCount);

});