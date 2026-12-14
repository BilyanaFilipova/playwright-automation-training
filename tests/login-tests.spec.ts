import { test, expect } from '@playwright/test';

test('Home page loads successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('City Services Portal');
});


test('Login fields are visible', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Password')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Login', exact: true })
  ).toBeVisible();
});


test('Invalid login shows an error', async ({ page }) => {
  await page.goto('/login');

  await page.getByLabel('Email').fill('invalid@example.com');
  await page.getByLabel('Password').fill('WrongPassword123');

  await page.getByRole('button', {
    name: 'Login',
    exact: true,
  }).click();

  const loginError = page.getByRole('alert').filter({
  hasText: 'Invalid email or password'
  });

  await expect(loginError).toBeVisible();
  await expect(loginError).toHaveText('Invalid email or password');
});




test('Successful login as Citizen', async ({ page }) => {

  // Arrange - Test data
  const email = 'john@example.com';
  const password = 'password123';

  await page.goto('/login');

  // Act - Login as Citizen
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);

  await page.getByRole('button', {
    name: 'Login',
    exact: true
  }).click();

  // Assert - Successful login
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole('banner')).toBeVisible();

});

test('Successful login as Clerk', async ({ page }) => {

  // Arrange - Test data
  const email = 'mary.clerk@city.gov';
  const password = 'password123';

  await page.goto('/login');

  // Act - Login as Clerk
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);

  await page.getByRole('button', {
    name: 'Login',
    exact: true
  }).click();

  // Assert - Successful login
  await expect(page).toHaveURL(/\/clerk\/inbox$/);
  await expect(page.getByRole('banner')).toBeVisible();

});
