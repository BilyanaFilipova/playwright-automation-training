import { test, expect } from '@playwright/test';

test('Citizen completes step 1 of New Request wizard', async ({ page }) => {

  // Arrange - Login as Citizen
  await page.goto('/login');

  await page.getByTestId('cs-prefill-citizen').click();

  await page.getByRole('button', {
    name: 'Login',
    exact: true
  }).click();

  await expect(page).toHaveURL(/\/dashboard$/);

  // Act - Open New Request wizard
  await page.getByRole('link', {
    name: 'New Request',
    exact: true
  }).click();

  // Fill Basic Information
  await page.getByRole('textbox', {
    name: 'Request Title'
  }).fill('Broken street light - Automation Test');

  await page.getByRole('textbox', {
    name: 'Description'
  }).fill('The street light is not working and needs repair to ensure pedestrian safety.');

  await page.getByTestId('cs-new-request-category')
  .getByRole('combobox').click();

  await page.getByRole('option', {
    name: 'Roads & Infrastructure'
  }).click();

  await page.getByRole('radio', {
    name: 'Low'
  }).check();

  await page.getByRole('button', {
    name: 'Next',
    exact: true
  }).click();

  // Assert - Step 2 is displayed
  await expect(page.getByRole('heading', {
    name: 'Step 2 of 5: Location Details'
  })).toBeVisible();

});