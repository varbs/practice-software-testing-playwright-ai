const uniqueEmail = 'test' + Date.now() + '@example.com';
const uniquePassword = 'XyZ' + Date.now() + '!';

const userData = {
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
    email: uniqueEmail,
    password: uniquePassword
};

module.exports = { userData };