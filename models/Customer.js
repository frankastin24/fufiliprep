const Customer = global.db.define('customer', {
    id: { type: 'number', key: true, autoIncrement: true },
    userId : { type: 'number' },
    name: { type: 'text' },
    email: { type: 'text' },
    phone: { type: 'text' },
    address: { type: 'text' },
    city: { type: 'text' },
    state: { type: 'text' },
    zip: { type: 'text' },
    country: { type: 'text' }
});

export default Customer;