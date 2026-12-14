import { type Page, expect } from '@playwright/test';

export async function loginAs(
  page: Page,
  role: 'Citizen' | 'Clerk'
): Promise<void> {

  const email = role === 'Citizen'
    ? 'john@example.com'
    : 'mary.clerk@city.gov';

  const password = 'password123';

  await page.goto('/login');

  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);

  await page.getByRole('button', {
    name: 'Login',
    exact: true
  }).click();

  const expectedURL = role === 'Citizen'
  ? /\/dashboard$/
  : /\/clerk\/inbox$/;

  await expect(page).toHaveURL(expectedURL);
  await expect(page.getByRole('banner')).toBeVisible();
}