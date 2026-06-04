<template>
  <div class="customers">
    <h1>Customers</h1>
    <ul>
        <li v-for="customer in customers" :key="customer.id"><p>{{customer.name}}</p> <button @click="showEditPopup(customer)">Edit</button></li>
    </ul>
    <button @click="displayAddCustomerPopup = true">Add Customer</button>
    <AddCustomerPopup class="customer-popup" v-if="displayAddCustomerPopup" @close="displayAddCustomerPopup = false" />

    <div class="customer-popup" v-if="displayEditCustomerPopup">
        <h2>Edit Customer</h2>
        
        <form @submit.prevent="editCustomer">
            <label for="name">Name:</label>
            <input type="text" id="name" v-model="store.selectedCustomer.name" required />
            <label for="email">Email:</label>
            <input type="email" id="email" v-model="store.selectedCustomer.email" required />
            <label for="phone">Phone:</label>
            <input type="tel" id="phone" v-model="store.selectedCustomer.phone" required />
            <label for="address">Address:</label>
            <input type="text" id="address" v-model="store.selectedCustomer.address" required />

            <button type="submit">Save</button>
            <button type="button" @click="displayEditCustomerPopup = false">Cancel</button>
        </form>
  </div>
</div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import AddCustomerPopup from './AddCustomerPopup.vue';

import { useAppStore } from '../../store/appStore.js';
const store = useAppStore();

const customers = ref([]);
const displayAddCustomerPopup = ref(false);
const displayEditCustomerPopup = ref(false);

const showEditPopup = (customer) => {
  store.selectedCustomer = customer; 
  displayEditCustomerPopup.value = true; 
};

onMounted(async () => {
    try {
        const response = await fetch('/api/get-customers');
        customers.value = await response.json();
    } catch (error) {
        console.error('Error fetching customers:', error);
    }
});     

</script>