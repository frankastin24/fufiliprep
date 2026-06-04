<template>
    <div class="add-customer-popup">
        <h2>Add Customer</h2>
        <form @submit.prevent="addCustomer">
        <label for="name">Name:</label>
        <input type="text" id="name" v-model="name" required />
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />
        <label for="phone">Phone:</label>
        <input type="tel" id="phone" v-model="phone" required />
        <label for="address">Address:</label>
        <input type="text" id="address" v-model="address" required />

        <button type="submit">Add</button>
        <button type="button" @click="$emit('close')">Cancel</button>
        </form>
    </div>
</template>
<script setup>
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const phone = ref('');
const address = ref('');
const addCustomer = async () => {
    try {
        const response = await fetch('/api/add-customer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: name.value, email: email.value, phone: phone.value, address: address.value })
        });
        if (response.ok) {
            name.value = '';
            email.value = '';
            phone.value = '';
            address.value = '';
            $emit('close');
        } else {
            console.error('Error adding customer:', response.statusText);
        }
    } catch (error) {
        console.error('Error adding customer:', error);
    }
};
</script>