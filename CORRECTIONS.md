# Corrections Log

Mistakes found and fixed, so they are not repeated. Rows marked **Superseded** describe a fix that was later replaced: follow the newer row, not the old one.

## Login page (2026-11-25)

| Date | Test Case | Mistake | Fix |
|------|-----------|---------|-----|
| 2026-11-25 | All | Used `data-testid` as testIdAttribute | Corrected to `data-test` in playwright.config.js |
| 2026-11-25 | TC-LOGIN-1 | Assumed login path was `/login` | Corrected to `/auth/login` |
| 2026-11-25 | TC-LOGIN-1 | Used a locked account | Switched to the working account in `LOGIN_TEST_EMAIL` (.env) |
| 2026-11-25 | TC-LOGIN-10 | Expected form error for SQL injection | Site returns email format error: "Email format is invalid" |
| 2026-11-25 | TC-LOGIN-16 | Whitespace-only email: expected message was a placeholder | Site returns "Email is required" |
| 2026-11-25 | TC-LOGIN-17 | Whitespace-only password expected password error | Site returns form error: "Invalid email or password" |
| 2026-11-25 | TC-LOGIN-18 | Email with spaces expected email error | Site returns form error: "Invalid email or password" |
| 2026-11-25 | TC-LOGIN-23 (was 22) | Expected aria-live on field errors | Only form error (login-error) has aria-live="assertive" |
| 2026-11-25 | TC-LOGIN-24 (was 23) | Expected focus to always move to first invalid field | **Superseded** by the 2026-11-25 aria-invalid row below. The old fix (made the check conditional) let the test pass whatever happened. |
| 2026-11-25 | TC-LOGIN-25 (was 24) | Assumed tab order: email → password → login button | **Superseded** by the tab-order row below. The recorded order (email → Google button) was also wrong. |
| 2026-11-25 | TC-LOGIN-19/20 (were 18/19) | Enter key tests didn't wait for navigation | Added accountPage verification after Enter key press |
| 2026-11-25 | TC-LOGIN-1/19/20 | Successful-login tests failed on every CI run | Cloudflare shows a security check on GitHub runners; tagged `@needs-real-browser`, CI skips the tag |
| 2026-11-25 | TC-LOGIN-14 | Wrong-password scenario used a real account, which got locked ("Account locked, too many failed attempts") | Uses a made-up email; failing-login scenarios never use a real account |
| 2026-11-25 | TC-LOGIN-18 | Data-driven loop (5–18) and Enter-key test both used TC-LOGIN-18 | Keyboard & accessibility tests renumbered to TC-LOGIN-19..25; ids now stored in test data, not a loop counter |
| 2026-11-25 | TC-LOGIN-25 | Tab-order test had no assertion; `page.evaluate(() => document.activeElement)` returns undefined | Asserts `toBeFocused()` on the real order: email → password → show-password toggle → Login → Register → Forgot password |
| 2026-11-25 | TC-LOGIN-24 | Focus assertions wrapped in try/catch, so the test could never fail; the site keeps focus on Login after an empty submit | Now asserts both field errors are shown and both inputs get `aria-invalid="true"` |
| 2026-11-25 | All | Debug `count()`/`console.log` left in `verifyErrorMessageVisible`; unused `waitForLoad` (networkidle) and focus helpers | Removed |

## Register page (2026-11-28)

| Date | Test Case | Mistake | Fix |
|------|-----------|---------|-----|
| 2026-11-28 | TC-REG-5 | Expected house_number to get aria-invalid="true" on empty submit | Site only sets aria-required on house_number; removed from field list |
| 2026-11-28 | TC-REG-4 | Password required-error text was cut off ("...can not include invalid ") | Full text ends with "...can not include invalid characters." |
| 2026-11-28 | TC-REG-13 | Expected field error for very long first name (300 chars) | Site shows form-level error: "The first name field must not be greater than 40 characters." |
| 2026-11-28 | TC-REG-19 | Expected field error for whitespace-only first name | Site shows form-level error: "The first name field is required." |
| 2026-11-28 | register.spec.js:1,2 | Unused `register` import from node:module | Removed |
| 2026-11-28 | TC-REG-1, TC-REG-20 | Double submit: clicked registerButton then expected redirect | Removed redundant registerButton.click() in tests |
| 2026-11-28 | TC-REG-15 | Used register() method which clicks button; then entered fields without reset | Replaced register() with explicit field fills via page object locators |
| 2026-11-28 | passwordLabel | Wrong selector: `label[for="email"]` instead of `label[for="password"]` | Corrected to `label[for="password"]` |
| 2026-11-28 | requiredErrors.js:5 (TC-REG-4) | Empty DOB error missing the "Date of Birth is required" suffix | Empty DOB shows "Please enter a valid date in YYYY-MM-DD format. Date of Birth is required". An invalid (non-empty) DOB (TC-REG-8) shows only "Please enter a valid date in YYYY-MM-DD format." |
