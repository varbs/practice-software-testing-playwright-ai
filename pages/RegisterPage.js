// @ts-check
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

/**
 * Page object for the registration page
 */
class RegisterPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    this.firstNameInput = page.getByTestId('first-name');
    this.lastNameInput = page.getByTestId('last-name');
    this.dobInput = page.getByTestId('dob');
    this.countrySelect = page.getByTestId('country');
    this.postalCodeInput = page.getByTestId('postal_code');
    this.houseNumberInput = page.getByTestId('house_number');
    this.streetInput = page.getByTestId('street');
    this.cityInput = page.getByTestId('city');
    this.stateInput = page.getByTestId('state');
    this.phoneInput = page.getByTestId('phone');
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.registerButton = page.getByTestId('register-submit');
    this.signInLink = page.getByTestId('nav-sign-in');

    this.errors = {
      firstName: page.getByTestId('first-name-error'),
      lastName: page.getByTestId('last-name-error'),
      dob: page.getByTestId('dob-error'),
      country: page.getByTestId('country-error'),
      postalCode: page.getByTestId('postal_code-error'),
      houseNumber: page.getByTestId('house_number-error'),
      street: page.getByTestId('street-error'),
      city: page.getByTestId('city-error'),
      state: page.getByTestId('state-error'),
      phone: page.getByTestId('phone-error'),
      email: page.getByTestId('email-error'),
      password: page.getByTestId('password-error'),
      form: page.getByTestId('register-error')
    };
  }

  /**
   * Fill and submit the registration form
   * @param {Object} data - Registration data
   * @param {string} data.firstName
   * @param {string} data.lastName
   * @param {string} data.dob - Date of birth in YYYY-MM-DD format
   * @param {string} data.country - ISO country code (e.g., 'US')
   * @param {string} data.postalCode
   * @param {string} data.houseNumber
   * @param {string} data.street
   * @param {string} data.city
   * @param {string} data.state
   * @param {string} data.phone - Numbers only
   * @param {string} data.email
   * @param {string} data.password
   */
  async register(data) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.dobInput.fill(data.dob);
    await this.countrySelect.selectOption(data.country);
    await this.postalCodeInput.fill(data.postalCode);
    await this.houseNumberInput.fill(data.houseNumber);
    await this.streetInput.fill(data.street);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
    await this.phoneInput.fill(data.phone);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.registerButton.click();
  }

  async clickSignIn() {
    await this.signInLink.click();
  }

  /**
   * @param {'firstName' | 'lastName' | 'dob' | 'country' | 'postalCode' | 'houseNumber' | 'street' | 'city' | 'state' | 'phone' | 'email' | 'password' | 'form'} errorOn
   * @param {string} message
   */
  async verifyErrorMessageVisible(errorOn, message) {
    await expect(this.errors[errorOn]).toHaveText(message);
  }

  async pressEnterInEmail() {
    await this.emailInput.press('Enter');
  }

  async pressEnterInPassword() {
    await this.passwordInput.press('Enter');
  }

  /**
 * @param {Array<[import('@playwright/test').Locator, RegExp]>} fieldsAndLabels
 */
  async verifyFieldsHaveLabels(fieldsAndLabels) {
    for (const [field, label] of fieldsAndLabels) {
      await expect(field).toHaveAccessibleName(label);
    }
  }

  async verifyAllFieldsMarkedInvalid() {
    const fields = [
      this.firstNameInput,
      this.lastNameInput,
      this.dobInput,
      this.countrySelect,
      this.postalCodeInput,
      this.streetInput,
      this.cityInput,
      this.stateInput,
      this.phoneInput,
      this.emailInput,
      this.passwordInput
    ];

    // Note: house_number does not get aria-invalid on this site
    for (const field of fields) {
      await expect(field).toHaveAttribute('aria-invalid', 'true');
    }
  }

  async verifyErrorsHaveRoleAlert() {
    const errorLocators = Object.values(this.errors).filter(e => e !== this.errors.form);
    for (const error of errorLocators) {
      await expect(error).toHaveAttribute('role', 'alert');
    }
  }

  /**
   * Real tab order: first-name → last-name → dob → country → postal_code → house_number → street → city → state → phone → email → password → [unnamed button] → register-submit
   * The unnamed button (likely password toggle) has no test id, so it is tabbed past, not asserted.
   */
  async verifyTabOrder() {
    await this.firstNameInput.focus();
    await this.page.keyboard.press('Tab');
    await expect(this.lastNameInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.dobInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.countrySelect).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.postalCodeInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.houseNumberInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.streetInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.cityInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.stateInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.phoneInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.emailInput).toBeFocused();
    await this.page.keyboard.press('Tab');
    await expect(this.passwordInput).toBeFocused();
    await this.page.keyboard.press('Tab'); // unnamed button (password toggle)
    await this.page.keyboard.press('Tab');
    await expect(this.registerButton).toBeFocused();
  }
}

module.exports = { RegisterPage };