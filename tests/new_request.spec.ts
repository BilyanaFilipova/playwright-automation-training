import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';
import * as path from 'node:path';

test.describe('New Request Wizard', () => {

    test.beforeEach(async ({ page }) => {

        // Arrange - Login as Citizen
        await loginAs(page, 'Citizen');

        // Arrange - Open New Request wizard
        await page.getByRole('link', { name: 'New Request', exact: true }).click();

    });

    test('Citizen successfully submits a new service request', async ({ page }) => {

        // Arrange - Test data

        // Step 1: Basic Information
        const title = `Broken street light - Automation Test ${Date.now()}`;
        const description = 'The street light is not working and needs repair to ensure pedestrian safety.';
        const category = 'Roads & Infrastructure';
        const priority = 'Low';

        // Step 2: Location Details
        const streetAddress = '15 Vitosha Boulevard';
        const city = 'Sofia';
        const postalCode = '1000';
        const locationDescription = 'The broken street light is located near the pedestrian crossing.';

        // Step 3: Contact Information
        const contactMethod = 'EMAIL';
        const email = 'automation@example.com';
        const phone = '0888123456';

        // Step 4: Additional Details
        const severity = '5';
        const isRecurring = false;
        const hasPermits = false;
        const isEmergency = false;
        const acceptTerms = true;
        const uploadFile = path.join(__dirname, 'test-files', 'screenshot.png');
        const requestDate = new Date().toLocaleDateString('en-US');

        // Act - Step 1: Basic Information
        await page.getByRole('textbox', { name: 'Request Title' }).fill(title);
        await page.getByRole('textbox', { name: 'Description' }).fill(description);
        await page.getByRole('combobox').click();
        await page.getByRole('option', { name: category }).click();
        await page.getByRole('radio', { name: priority }).check();
        await page.getByRole('button', { name: 'Next', exact: true }).click();

        // Assert - Step 2 is displayed
        await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

        // Act - Step 2: Location Details
        await page.getByRole('textbox', { name: 'Street Address', exact: true }).fill(streetAddress);
        await page.getByRole('textbox', { name: 'City', exact: true }).fill(city);
        await page.getByRole('textbox', { name: 'Postal Code', exact: true }).fill(postalCode);
        await page.getByRole('textbox', { name: 'Location Description', exact: true }).fill(locationDescription);
        await page.getByRole('button', { name: 'Next', exact: true }).click();

        // Assert - Step 3 is displayed
        await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information' })).toBeVisible();

        // Act - Step 3: Contact Information
        await page.getByRole('textbox', { name: 'Email', exact: true }).fill(email);
        await page.getByRole('textbox', { name: 'Phone', exact: true }).fill(phone);
        await page.getByRole('button', { name: 'Next', exact: true }).click();

        // Assert - Step 4 is displayed
        await expect(page.getByRole('heading', { name: 'Step 4 of 5: Additional Details' })).toBeVisible();

        // Act - Step 4: Additional Details
        await page.getByTestId('cs-new-request-image-upload').setInputFiles(uploadFile);

        const termsCheckbox = page.getByRole('checkbox', { name: 'I agree to the terms and conditions' });

        await termsCheckbox.setChecked(acceptTerms);
        await expect(termsCheckbox).toBeChecked();
        await page.getByRole('button', { name: 'Next', exact: true }).click();

        // Assert - Step 5 is displayed
        await expect(page.getByRole('heading', { name: 'Review Your Request' })).toBeVisible();

        // Step 5: Review - Soft Assertions

        // Basic Information
        await expect.soft(page.getByText(`Request Title: ${title}`)).toBeVisible();
        await expect.soft(page.getByText(description, { exact: true })).toBeVisible();
        await expect.soft(page.getByText(`Category: ${category}`)).toBeVisible();
        await expect.soft(page.getByText(`Priority: ${priority.toUpperCase()}`)).toBeVisible();

        // Location Details
        await expect.soft(page.getByText(`Address: ${streetAddress}`)).toBeVisible();
        await expect.soft(page.getByText(`City: ${city}`)).toBeVisible();
        await expect.soft(page.getByText(`Postal Code: ${postalCode}`)).toBeVisible();
        await expect.soft(page.getByText(`Location Description: ${locationDescription}`)).toBeVisible();

        // Contact Information
        await expect.soft(page.getByText(`Preferred Contact Method: ${contactMethod}`)).toBeVisible();
        await expect.soft(page.getByText(`Email: ${email}`)).toBeVisible();
        await expect.soft(page.getByText(`Phone: ${phone}`)).toBeVisible();

        // Additional Details
        await expect.soft(page.getByText(`Severity (1-10): ${severity}/`)).toBeVisible();
        await expect.soft(page.getByText(`Is this a recurring issue?: ${isRecurring ? 'Yes' : 'No'}`)).toBeVisible();
        await expect.soft(page.getByText(`Do you have relevant permits?: ${hasPermits ? 'Yes' : 'No'}`)).toBeVisible();
        await expect.soft(page.getByText(`Is this an emergency?: ${isEmergency ? 'Yes' : 'No'}`)).toBeVisible();
        await expect.soft(page.getByText(`Date of Request: ${requestDate}`)).toBeVisible();

        // Do not submit if any review assertion failed
        expect(test.info().errors).toHaveLength(0);

        // Prepare to capture the POST response
        const responsePromise = page.waitForResponse(response => response.url().includes('/requests') && response.request().method() === 'POST');

        // Act - Submit Request
        await page.getByRole('button', { name: 'Submit Request', exact: true }).click();

        // Assert - API response
        const response = await responsePromise;
        expect(response.ok()).toBeTruthy();

        // Assert - Success confirmation
        await expect(page.getByTestId('cs-form-submit-success')).toBeVisible();
        await expect(page.getByTestId('cs-form-submit-success')).toContainText('Your service request has been submitted successfully!');

        // Assert - Redirect to My Requests
        await expect(page).toHaveURL(/\/citizen\/requests\/?$/);

        // Assert - Submitted request is displayed
        const submittedRequest = page.getByRole('row').filter({ hasText: title });
        await expect(submittedRequest).toHaveCount(1);
        await expect(submittedRequest).toBeVisible();

    });


    // Negative test case to verify that the citizen cannot proceed when the request title is empty
    test('Citizen cannot proceed without a request title', async ({ page }) => {

    // Arrange - Test data
    const description = 'The street light is not working and needs repair to ensure pedestrian safety.';
    const category = 'Roads & Infrastructure';
    const priority = 'Low';

    // Act - Complete Step 1 without a title
    await page.getByRole('textbox', { name: 'Request Title' }).fill('');
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: category }).click();
    await page.getByRole('radio', { name: priority }).check();

    // Assert - Required title is empty
    await expect(page.getByRole('textbox', { name: 'Request Title' })).toBeEmpty();

    // Assert - Next button is enabled
    await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeEnabled();

    // Act - Attempt to proceed without a required title
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - User remains on Step 1
    await expect(page.getByRole('textbox', { name: 'Request Title' })).toBeVisible();

    // Assert - Title validation message is displayed
    await expect(page.getByText('Title must be at least 5 characters', { exact: true })).toBeVisible();

    // Assert - Only one validation error remains
    await expect(page.getByText('1 error(s) remaining', { exact: false })).toBeVisible();

    });


    // Negative test case to verify that the citizen cannot proceed when the request title is shorter than 5 characters
    test('Citizen cannot proceed with a title shorter than 5 characters', async ({ page }) => {

    // Arrange - Test data
    const title = 'Road';
    const description = 'The street light is not working and needs repair to ensure pedestrian safety.';
    const category = 'Roads & Infrastructure';
    const priority = 'Low';

    // Act - Complete Step 1 with an invalid title
    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: category }).click();
    await page.getByRole('radio', { name: priority }).check();

    // Assert - Title contains the invalid value
    await expect(page.getByRole('textbox', { name: 'Request Title' })).toHaveValue(title);

    // Act - Attempt to proceed with a short title
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - User remains on Step 1
    await expect(page.getByRole('textbox', { name: 'Request Title' })).toBeVisible();

    // Assert - Title validation message is displayed
    await expect(page.getByText('Title must be at least 5 characters', { exact: true })).toBeVisible();

    // Assert - Only one validation error remains
    await expect(page.getByText('1 error(s) remaining', { exact: false })).toBeVisible();

    });

    // Negative test case to verify that a validation error is displayed for an unsupported file type
    test('Citizen receives a validation error for an unsupported file type', async ({ page }) => {

    // Arrange - Test data
    const title = 'Broken street light';
    const description = 'The street light is not working and needs repair to ensure pedestrian safety.';
    const category = 'Roads & Infrastructure';
    const priority = 'Low';
    const streetAddress = '15 Vitosha Boulevard';
    const city = 'Sofia';
    const postalCode = '1000';
    const locationDescription = 'Near the pedestrian crossing.';
    const email = 'automation@example.com';
    const phone = '0888123456';
    const uploadFile = path.join(__dirname, 'test-files', 'invalid.txt');

    // Act - Step 1: Basic Information
    await page.getByRole('textbox', { name: 'Request Title' }).fill(title);
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: category }).click();
    await page.getByRole('radio', { name: priority }).check();
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 2 is displayed
    await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

    // Act - Step 2: Location Details
    await page.getByRole('textbox', { name: 'Street Address', exact: true }).fill(streetAddress);
    await page.getByRole('textbox', { name: 'City', exact: true }).fill(city);
    await page.getByRole('textbox', { name: 'Postal Code', exact: true }).fill(postalCode);
    await page.getByRole('textbox', { name: 'Location Description', exact: true }).fill(locationDescription);
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 3 is displayed
    await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information' })).toBeVisible();

    // Act - Step 3: Contact Information
    await page.getByRole('textbox', { name: 'Email', exact: true }).fill(email);
    await page.getByRole('textbox', { name: 'Phone', exact: true }).fill(phone);
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - Step 4 is displayed
    await expect(page.getByRole('heading', { name: 'Step 4 of 5: Additional Details' })).toBeVisible();

    // Act - Upload an invalid file
    await page.getByTestId('cs-new-request-image-upload').setInputFiles(uploadFile);

    // Act - Upload an invalid file
    await page.getByTestId('cs-new-request-image-upload').setInputFiles(uploadFile);

    // Act - Accept terms and conditions
    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();

    // Act - Proceed to the review step
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    // Assert - File validation message is displayed
    await expect(page.getByTestId('cs-form-submit-error')).toBeVisible();
    await expect(page.getByTestId('cs-form-submit-error')).toContainText('Please upload an image file (JPG, PNG, GIF)');

    });

});