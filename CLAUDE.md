# Project: Playwright tests for https://practicesoftwaretesting.com (public practice shop)

## Stack and commands
- JavaScript (CommonJS), @playwright/test, Page Object Model
- Run all: `npx playwright test` | one file: `npx playwright test tests/login.spec.js`
- Run what CI runs: `npx playwright test --grep-invert @needs-real-browser`
- List tests (check ids and grouping): `npx playwright test --list`
- Report: `npx playwright show-report`

## Structure
- pages/ page objects (extend BasePage)
- fixtures/fixture.js registers page objects. Specs import `test` from here.
- tests/ specs | test-data/ scenarios and user factories

## Environment
- `.env` (copy from `.env.example`): `BASE_URL`, `API_URL`, `LOGIN_TEST_EMAIL`, `PASSWORD`, `NEGATIVE_TEST_EMAIL`.
- GitHub Actions reads the same names from repository variables (`BASE_URL`, `API_URL`) and secrets (the rest).

## Rules
- Locators: check in DevTools which attribute holds the test ids, set `testIdAttribute` in the config, then use getByTestId, then getByRole. Ask before using any other kind of locator.
- No XPath, no fixed waits (`waitForTimeout`). Use web-first assertions.
- Every test asserts a user-visible outcome and can fail. Tests are independent: no shared accounts or data between tests.
- Credentials, real account emails, base URL and API URL come from .env (see .env.example). Never hardcode them, in code, test data or docs.
- Test titles: `TC-<AREA>-<N> - Verify <expected behaviour>`, including data-driven tests. Each TC id is unique and defined in one place.
- Read CORRECTIONS.md before writing tests. Add one line to it for every mistake of yours that is fixed.
- Only automate this practice site, with light traffic. No load testing. Tests that create accounts make a real account per run, so keep them few.

## CI
- Cloudflare blocks successful login and registration on GitHub runners. Tag those tests `{ tag: '@needs-real-browser' }`; CI skips them and they run locally.
- Changes go to `main` through a pull request, and CI must be green before merging.

## Skills (in .claude/skills/)
- `exploring-a-feature`: before writing tests for a new page. Produces a test-case list to review, no code.
- `writing-playwright-tests`: when writing or changing tests. Holds the detailed coding rules.
- `reviewing-playwright-tests`: before committing or merging, or when a passing test is not trusted.
