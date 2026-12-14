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


//test('get started link', async ({ page }) => {
  //await page.goto('http://localhost:5173/login');

  // Click the get started link.
  //await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
//});
