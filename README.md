# Playwright NeVA

Automated browser tests for the [National e-Vidhan Application (NeVA)](https://neva.gov.in/) website, built with Playwright Test.

## Prerequisites

- [Node.js](https://nodejs.org/) LTS
- npm (included with Node.js)

## Setup

Install the project dependencies:

```powershell
npm ci
```

Install the Chromium browser used by the test configuration:

```powershell
npx playwright install chromium
```

On a fresh Linux environment, install the browser system dependencies as well:

```powershell
npx playwright install --with-deps chromium
```

## Running tests

Run the complete suite:

```powershell
npx playwright test
```

Run a specific test file:

```powershell
npx playwright test tests\Today_AllState.spec.ts
```

Run tests in headed mode:

```powershell
npx playwright test --headed
```

Open Playwright's interactive UI:

```powershell
npx playwright test --ui
```

Run one test by title:

```powershell
npx playwright test -g "Delhi LA Verification"
```

## Test suite

The test files are located in [`tests`](./tests):

- `Today_AllState.spec.ts` verifies the Delhi assembly's "Today" page, including birthday information.
- `LOB_All_State.spec.ts` verifies Rajasthan's Legislative Assembly and List of Business workflow.
- `Neva_AllState_Governor_Chief Minister_Speakert_Secretary_Check.spec.ts` verifies the NeVA title and Uttar Pradesh legislative officials.

The tests navigate to the live `https://neva.gov.in/` website and depend on its current page structure and content. Changes to the website may require updates to selectors or expected data.

The `LOB_All_State.spec.ts` test writes temporary text files under `tests/` while collecting list-of-business data. These files are part of the test workflow and may be regenerated during a run.

## Configuration

[`playwright.config.ts`](./playwright.config.ts) defines the test environment:

- Tests are discovered from `tests/`.
- Tests run in parallel locally.
- Chromium is the configured browser project.
- HTML reports are generated in `playwright-report/`.
- Traces are captured on the first retry.
- CI runs with one worker and two retries.

Run the HTML report viewer after a test run:

```powershell
npx playwright show-report
```

## Continuous integration

The GitHub Actions workflow in [`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml) runs on pushes and pull requests to `main` or `master`. It installs dependencies and Chromium, executes the suite, and uploads the HTML report as a workflow artifact.
