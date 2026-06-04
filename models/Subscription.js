const Subscription = global.db.define('Subscription', {
    id: { type: 'number', key: true, autoIncrement: true },
    stripeId: { type: 'text' },
    userId: { type: 'number' },
    plan: { type: 'text' },
    status: { type: 'text' },
    currentPeriodStart: { type: 'date' },
    currentPeriodEnd: { type: 'date' }
});

export default Subscription;