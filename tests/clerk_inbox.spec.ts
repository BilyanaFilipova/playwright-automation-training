import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';

test.describe('Clerk Inbox', () => {

    test.beforeEach(async ({ page }) => {

        // Arrange - Login as Clerk
        await loginAs(page, 'Clerk');

    });

    test('Clerk can view service requests', async ({ page }) => {

        // Assert - Inbox page is displayed
        await expect(page).toHaveURL(/\/clerk\/inbox$/);

        await expect(page.getByText('Service Requests', {
            exact: true
        })).toBeVisible();

        // Locate service requests
        const requests = page.locator(
            '[data-testid^="cs-inbox-request-"]:not([data-testid="cs-inbox-request-list"])'
        );

        // Assert - Service requests are displayed
        await expect(requests.first()).toBeVisible();

        const requestCount = await requests.count();

        expect(requestCount).toBeGreaterThan(0);

        console.log(`Number of displayed requests: ${requestCount}`);

    });

    test('Clerk can filter requests by status', async ({ page }) => {

        // Arrange - Test data
        const expectedStatus = 'Submitted';

        const requests = page.locator('[data-testid^="cs-inbox-request-"]:not([data-testid="cs-inbox-request-list"])');

        const statusFilter = page
            .getByTestId('cs-inbox-status-filter')
            .getByRole('combobox');

        await test.step('Filter requests by Submitted status', async () => {

            // Act - Open status dropdown
            await statusFilter.click();

            // Act - Select Submitted
            await page.getByRole('option', {
                name: expectedStatus,
                exact: true
            }).click();

            // Assert - Selected status
            await expect(statusFilter).toHaveText(expectedStatus);

        });

        await test.step('Verify filtered requests', async () => {

            // Assert - Wait for filtered results
            await expect.poll(async () => {

                const requestTexts = await requests.allTextContents();

                return requestTexts.length > 0 &&
                    requestTexts.every(text =>
                        text.includes(expectedStatus.toUpperCase())
                    );

            }).toBe(true);

            const requestCount = await requests.count();

            expect(requestCount).toBeGreaterThan(0);

            console.log(`Number of filtered requests: ${requestCount}`);

        });
    });

    test('Clerk can open a service request', async ({ page }) => {

        // Arrange - Locate service requests
        const requests = page.locator(
            '[data-testid^="cs-inbox-request-"]:not([data-testid="cs-inbox-request-list"])'
        );

        const firstRequest = requests.first();

        await expect(firstRequest).toBeVisible();

        // Extract the Request ID from the first request
        const requestText = await firstRequest.innerText();

        const requestId = requestText.match(/REQ-\d{4}-\d+/)?.[0];

        expect(requestId).toBeDefined();

        await test.step('Open the first service request', async () => {

            // Act
            await firstRequest.click();

        });

        await test.step('Verify the selected request details', async () => {

            // Assert - Verify Request ID
            await expect(page.getByText(`Request ID: ${requestId}`, {
                exact: true
            })).toBeVisible();

            // Assert - Verify Request Details section
            await expect(page.getByText('Request Details', {
                exact: true
            })).toBeVisible();

            console.log(`Opened request: ${requestId}`);

        });

    });

});
