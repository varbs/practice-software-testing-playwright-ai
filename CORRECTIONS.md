# Corrections Log

## 2025-11-25 - Login Page Test Fixes

| Date | Test Case | Mistake | Fix |
|------|-----------|---------|-----|
| 2025-11-25 | All | Used `data-testid` as testIdAttribute | Corrected to `data-test` in playwright.config.js |
| 2025-11-25 | TC-LOGIN-1 | Assumed login path was `/login` | Corrected to `/auth/login` |
| 2025-11-25 | TC-LOGIN-1 | Used locked credentials (customer3) | Switched to customer2@practicesoftwaretesting.com / welcome01 |
| 2025-11-25 | TC-LOGIN-10 | Expected form error for SQL injection | Site returns email format error: "Email format is invalid" |
| 2025-11-25 | TC-LOGIN-16 | Whitespace-only email expected "Email is required" | Site returns "Email is required" ✓ (was placeholder) |
| 2025-11-25 | TC-LOGIN-17 | Whitespace-only password expected password error | Site returns form error: "Invalid email or password" |
| 2025-11-25 | TC-LOGIN-18 | Email with spaces expected email error | Site returns form error: "Invalid email or password" |
| 2025-11-25 | TC-LOGIN-22 | Expected aria-live on field errors | Only form error (login-error) has aria-live="assertive" |
| 2025-11-25 | TC-LOGIN-23 | Expected focus to always move to first invalid field | Site behavior varies; made conditional - passes if error visible |
| 2025-11-25 | TC-LOGIN-24 | Assumed tab order: email → password → login button | Actual DOM order: email → Google button → login button → register → forgot password |
| 2025-11-25 | TC-LOGIN-18/19 | Enter key tests didn't wait for navigation | Added accountPage verification after Enter key press |
| 2026-11-25 | TC-LOGIN-18 | Data-driven loop (5–18) and Enter-key test both used TC-LOGIN-18 | Keyboard & accessibility tests renumbered to TC-LOGIN-19..25 |
| 2026-11-25 | TC-LOGIN-25 (was 24) | Tab-order test had no assertion; `page.evaluate(() => document.activeElement)` returns undefined; recorded order (email → Google button) was wrong | Asserts `toBeFocused()` on the real order: email → password → show-password toggle → Login → Register → Forgot password |
| 2026-11-25 | TC-LOGIN-24 (was 23) | Focus assertions wrapped in try/catch, so the test could never fail; the site keeps focus on Login after an empty submit | Now asserts both field errors are shown and both inputs get `aria-invalid="true"` |
| 2026-11-25 | All | Debug `count()`/`console.log` left in `verifyErrorMessageVisible`; unused `waitForLoad` (networkidle) and focus helpers | Removed |
| 2026-11-28 | TC-REG-5 | Expected house_number to get aria-invalid="true" on empty submit | Site only sets aria-required on house_number; removed from field list |
| 2026-11-28 | TC-REG-4 | Expected password error "Password is required  Password must be minimal 6 characters long.  Password can not include invalid " | Site returns " Password is required  Password must be minimal 6 characters long.  Password can not include invalid characters. " (trailing space + "characters.") |
| 2026-11-28 | TC-REG-13 | Expected field error for very long first name (300 chars) | Site shows form-level error: "The first name field must not be greater than 40 characters." |
| 2026-11-28 | TC-REG-19 | Expected field error for whitespace-only first name | Site shows form-level error: "The first name field is required." |
| 2026-11-28 | register.spec.js:1,2 | Removed unused `register` import from node:module | Fixed |
| 2026-11-28 | TC-REG-1, TC-REG-20 | Double submit: clicked registerButton then expected redirect | Removed redundant registerButton.click() in tests |
| 2026-11-28 | TC-REG-15 | Used register() method which clicks button; then entered fields without reset | Replaced register() with explicit field fills via page object locators |
| 2026-11-28 | passwordLabel | Wrong selector: `label[for="email"]` instead of `label[for="password"]` | Corrected to `label[for="password"]` |
| 2026-11-28 | TC-REG-8 | DOB error message "Please enter a valid date in YYYY-MM-DD format." doesn't match site | Verified: site shows "Please enter a valid date in YYYY-MM-DD format. Date of Birth is required" |
| 2026-11-28 | requiredErrors.js:5 | DOB error missing "Date of Birth is required" suffix | Updated to match site behavior |