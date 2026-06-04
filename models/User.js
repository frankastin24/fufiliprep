const User = global.db.define('User', {
    id: { type: 'number', key: true, autoIncrement: true },
    email: { type: 'text' },
    username: { type: 'text' },
    password: { type: 'text' },
    subscriptionId: { type: 'text' }
});

export default User;