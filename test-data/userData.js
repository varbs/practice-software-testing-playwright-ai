// @ts-check
const { randomUUID } = require('crypto');

function makeUser() {
    const id = randomUUID().slice(0, 8);

    return {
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
        email: `test.${id}@example.com`,
        password: `XyZ${id}!`
    }
};

module.exports = { makeUser };