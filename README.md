# City Services Portal – Playwright Automation

## Overview

This project contains automated UI tests for the City Services Portal using Playwright and TypeScript.

It was created as part of the Playwright & TypeScript Test Automation Programme – Homework 15.

## Prerequisites

- Node.js
- npm
- Git
- City Services Portal application

## Installation

Clone the repository:

```bash
git clone https://github.com/BilyanaFilipova/playwright-automation-training.git
cd playwright-automation-training
```

Install project dependencies:

```bash
npm ci
```

Install the required browsers:

```bash
npx playwright install chromium firefox
```

## Environment Configuration

Create a local `.env` file using `.env.example`.

For Windows CMD:

```cmd
copy .env.example .env
```

The default application URL is:

```env
BASE_URL=http://localhost:5173
```

The `.env` file is excluded from Git.

## Start the Application

Open a separate terminal and navigate to the City Services Portal `ui` directory inside the application repository.

Start the application:

```bash
npm run dev
```

Keep the application running while executing the tests.

## Test Scenarios

| Test | Description |
|---|---|
| Home page loads successfully | Verifies the application page title. |
| Login fields are visible | Verifies that the email field, password field and Login button are visible. |
| Invalid login shows an error | Verifies that an unsuccessful login displays an error message. |

## Run Tests

Run the City Services Portal tests in both browsers:

```bash
npx playwright test tests/city_services.spec.ts --workers=1
```

Run tests in headed mode:

```bash
npx playwright test tests/city_services.spec.ts --headed --workers=1
```

Run tests in Chromium:

```bash
npx playwright test tests/city_services.spec.ts --project=chromium
```

Run tests in Firefox:

```bash
npx playwright test tests/city_services.spec.ts --project=firefox
```

## Playwright Configuration

- **Browsers:** Chromium and Firefox
- **Test timeout:** 30 seconds
- **Assertion timeout:** 5 seconds
- **Reporters:** HTML and list
- **Screenshots:** only on failure
- **Traces:** on first retry
- **Retries:** 2 in CI, 0 locally

## TypeScript Validation

```bash
npx tsc --noEmit
```

## HTML Report

Open the latest test report:

```bash
npx playwright show-report
```

If the default port is already in use:

```bash
npx playwright show-report --port 9324
```

## Test Results

All three City Services Portal tests passed in both Chromium and Firefox.

**Total: 6 passed.**

![Playwright HTML Report](screenshots/01-html-report.png)


## Trace Viewer and Failure Analysis

An intentional assertion failure was used to verify
screenshot capture and trace generation on the first retry.

The original assertion was restored, and all six tests
passed successfully.

![Playwright Trace Viewer](screenshots/02-trace-viewer.png)