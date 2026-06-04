const Product = global.db.define('product', {
    id: { type: 'number', key: true, autoIncrement: true },
    userId : { type: 'number' },
    customerId : { type: 'number' },
    name: { type: 'text' },
    description: { type: 'text' },
    price: { type: 'number' },
    stock: { type: 'number' }
});

export default Product;