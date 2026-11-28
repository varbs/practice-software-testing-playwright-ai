const { test, expect } = require('../fixtures/fixture');
const { userData } = require('../test-data/userData');
const { invalidRegisterScenarios } = require('../test-data/registerData');
const { registerRequiredErrors } = require('../test-data/requiredErrors'); 

test.describe('Normal User Flow', () => {

  test.beforeEach(async ({ registerPage }) => {
    await registerPage.goto('/auth/register');
  });

  test('TC-REG-1 - Verify valid registration redirects to login page', { tag: '@needs-real-browser' }, async ({ registerPage, page }) => {
    await registerPage.register(userData);
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('TC-REG-2 - Verify Sign in link navigates to login page', async ({ registerPage, page }) => {
    await registerPage.clickSignIn();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});

test.describe('Field Labels and Accessibility', () => {

  test.beforeEach(async ({ registerPage }) => {
    await registerPage.goto('/auth/register');
  });

  test('TC-REG-3 - Verify all field labels are associated', async ({ registerPage }) => {
    await registerPage.verifyFirstNameLabelExists();
    await registerPage.verifyLastNameLabelExists();
    await registerPage.verifyDobLabelExists();
    await registerPage.verifyCountryLabelExists();
    await registerPage.verifyPostalCodeLabelExists();
    await registerPage.verifyHouseNumberLabelExists();
    await registerPage.verifyStreetLabelExists();
    await registerPage.verifyCityLabelExists();
    await registerPage.verifyStateLabelExists();
    await registerPage.verifyPhoneLabelExists();
    await registerPage.verifyEmailLabelExists();
    await registerPage.verifyPasswordLabelExists();
  });

  test('TC-REG-5 - Verify empty submit marks all fields aria-invalid', async ({ registerPage }) => {
    await registerPage.registerButton.click();
    await registerPage.verifyAllFieldsMarkedInvalid();
  });

  test('TC-REG-17 - Verify form error has role=alert for screen readers', async ({ registerPage }) => {
    await registerPage.registerButton.click();
    await registerPage.verifyErrorsHaveRoleAlert();
  });
});

test.describe('Wrong or Missing Input', () => {

  test.beforeEach(async ({ registerPage }) => {
    await registerPage.goto('/auth/register');
  });

  // Empty submit test - covers TC-REG-4
  test('TC-REG-4 - Verify empty submit shows errors for all required fields', async ({ registerPage }) => {
    await registerPage.registerButton.click();

    for(const [field, message] of registerRequiredErrors){
      await registerPage.verifyErrorMessageVisible(field, message);
    }
  });

  // Data-driven tests for wrong/missing input
  for (const scenario of invalidRegisterScenarios) {
    if (scenario.errorOn) {
      test(`${scenario.id} - Verify error with ${scenario.description}`, async ({ registerPage }) => {
        await registerPage.register(scenario.data);
        await registerPage.verifyErrorMessageVisible(scenario.errorOn, scenario.expectedError);
      });
    }
  }
});

test.describe('Keyboard and Accessibility', () => {

  test.beforeEach(async ({ registerPage }) => {
    await registerPage.goto('/auth/register');
  });

  test('TC-REG-15 - Verify Enter key in email field submits form', { tag: '@needs-real-browser' }, async ({ registerPage, page }) => {
    await registerPage.goto('/auth/register');
    await registerPage.firstNameInput.fill(userData.firstName);
    await registerPage.lastNameInput.fill(userData.lastName);
    await registerPage.dobInput.fill(userData.dob);
    await registerPage.countrySelect.selectOption(userData.country);
    await registerPage.postalCodeInput.fill(userData.postalCode);
    await registerPage.houseNumberInput.fill(userData.houseNumber);
    await registerPage.streetInput.fill(userData.street);
    await registerPage.cityInput.fill(userData.city);
    await registerPage.stateInput.fill(userData.state);
    await registerPage.phoneInput.fill(userData.phone);
    await registerPage.emailInput.fill(userData.email);
    await registerPage.passwordInput.fill(userData.password);
    await registerPage.pressEnterInEmail();

    // Wait for navigation after Enter key submits the form
    await page.waitForURL(/\/auth\/login/);
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('TC-REG-16 - Verify tab order through all form fields', async ({ registerPage }) => {
    await registerPage.verifyTabOrder();
  });
});

test.describe('Integration', () => {

  test('TC-REG-20 - Verify successful registration then login works', { tag: '@needs-real-browser' }, async ({ registerPage, loginPage, accountPage }) => {
    // Register
    await registerPage.goto('/auth/register');
    await registerPage.register(userData);

    await expect(registerPage.page).toHaveURL(/\/auth\/login/);

    // Login with the same credentials
    await loginPage.login(userData.email, userData.password);
    await accountPage.verifyAccountPageIsVisible();
  });
});