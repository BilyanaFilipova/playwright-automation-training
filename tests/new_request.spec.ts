import { test, expect } from '@playwright/test';

test('Citizen completes steps 1 and 2 of New Request wizard', async ({ page }) => {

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

    await page.getByRole('combobox').click();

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

    // Act - Fill Step 2: Location Details

    await page.getByRole('textbox', {
        name: 'Street Address',
        exact: true
    }).fill('15 Vitosha Boulevard');

    await page.getByRole('textbox', {
        name: 'City',
        exact: true
    }).fill('Sofia');

    await page.getByRole('textbox', {
        name: 'Postal Code',
        exact: true
    }).fill('1000');

    await page.getByRole('textbox', {
        name: 'Location Description',
        exact: true
    }).fill('The broken street light is located near the pedestrian crossing.');

    // Continue to Step 3
    await page.getByRole('button', {
        name: 'Next',
        exact: true
    }).click();

    // Assert - Step 3 is displayed
    await expect(page.getByRole('heading', {
        name: 'Step 3 of 5: Contact Information'
    })).toBeVisible();

});