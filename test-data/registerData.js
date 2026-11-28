const invalidRegisterScenarios = [
  // Empty and required field errors
  {
    id: 'TC-REG-4',
    description: 'empty submit - all required fields',
    data: {
      firstName: '',
      lastName: '',
      dob: '',
      country: '',
      postalCode: '',
      houseNumber: '',
      street: '',
      city: '',
      state: '',
      phone: '',
      email: '',
      password: ''
    },
    // We'll verify all errors in a dedicated test, not via this loop
  },

  // Wrong or Missing Input
  {
    id: 'TC-REG-6',
    description: 'invalid email format',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'invalid_email',
      password: 'ValidPass123!'
    },
    errorOn: 'email',
    expectedError: 'Email format is invalid'
  },
  {
    id: 'TC-REG-7',
    description: 'short password',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'test@example.com',
      password: '123'
    },
    errorOn: 'password',
    expectedError: 'Password must be minimal 6 characters long.  Password can not include invalid characters.'
  },
  {
    id: 'TC-REG-8',
    description: 'invalid DOB format',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: 'invalid-date',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'test@example.com',
      password: 'ValidPass123!'
    },
    errorOn: 'dob',
    expectedError: 'Please enter a valid date in YYYY-MM-DD format.'
  },
  {
    id: 'TC-REG-9',
    description: 'phone with letters',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: 'abc-defg',
      email: 'test@example.com',
      password: 'ValidPass123!'
    },
    errorOn: 'phone',
    expectedError: 'Only numbers are allowed.'
  },

  // Error States
  {
    id: 'TC-REG-10',
    description: 'duplicate email',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'customer2@practicesoftwaretesting.com',
      password: 'ValidPass123!'
    },
    errorOn: 'form',
    expectedError: 'A customer with this email address already exists.'
  },
  {
    id: 'TC-REG-11',
    description: 'leaked password',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'newunique' + Date.now() + '@example.com',
      password: 'Pass123!'
    },
    errorOn: 'form',
    expectedError: 'The given password has appeared in a data leak. Please choose a different password.'
  },

  // Edge/Security
  {
    id: 'TC-REG-12',
    description: 'SQL injection in email',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: "' OR '1'='1",
      password: 'ValidPass123!'
    },
    errorOn: 'email',
    expectedError: 'Email format is invalid'
  },
  {
    id: 'TC-REG-13',
    description: 'very long first name',
    data: {
      firstName: 'a'.repeat(300),
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'test@example.com',
      password: 'ValidPass123!'
    },
    errorOn: 'form',
    expectedError: 'The first name field must not be greater than 40 characters.'
  },
  {
    id: 'TC-REG-14',
    description: 'very long password',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'test@example.com',
      password: 'a'.repeat(130)
    },
    errorOn: 'password',
    expectedError: 'Password can not include invalid characters.' // VERIFY ON SITE - may differ
  },
  {
    id: 'TC-REG-19',
    description: 'whitespace-only first name',
    data: {
      firstName: '   ',
      lastName: 'Doe',
      dob: '1990-01-01',
      country: 'US',
      postalCode: '10001',
      houseNumber: '42',
      street: 'Main Street',
      city: 'New York',
      state: 'NY',
      phone: '5551234',
      email: 'test@example.com',
      password: 'ValidPass123!'
    },
    errorOn: 'form',
    expectedError: 'The first name field is required.'
  }
];

module.exports = { invalidRegisterScenarios };