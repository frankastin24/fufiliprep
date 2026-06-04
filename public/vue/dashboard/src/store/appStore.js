import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
    state: () => ({
        // Define your state properties here
        
        user: null,
        
        state: 'check-in',

        checkIn: {
            customer: null,
            package: '',
            state: 'customer',
            scanCodeMap: {
                'SK-001': 'clearCustomer',
                'SK-002': 'clearPackage',
                'SK-003': 'abort',
                'SK-004': 'quantity',
                'SK-005': 'asin',
                'SK-006': 'incrementQuantity',
                'SK-007': 'decrementQuantity',
                'SK-008': 'confirm',
                'SK-010': 'conditionNew',
                'SK-011': 'conditionDamaged',
            }

        },

    }),
    actions: {
        // Define your actions here
    },
    getters: {
        // Define your getters here
    }
})
