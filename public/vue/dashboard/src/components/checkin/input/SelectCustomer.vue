<template>
    <div class="input">
        
        <input type="text" @keydown="onKeyDown" @input="search" placeholder="Search customers..." v-model="searchQuery" />
        
        <ul v-if="searchResults.length > 0">
            <li v-for="(customer, index) in searchResults" :key="customer.id" :class="{ 'selected': index === currentCustomerSelection }" @click="selectCustomer(index)">
                {{ customer.name }}
            </li>
        </ul>

    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'

const searchQuery = ref('')

let customers = [];
const searchResults = ref([]);
const currentCustomerSelection = ref(-1);
const onKeyDown = (e) => {


    if (e.key == 'ArrowDown') {

        if (searchResults.value.length < 1) return;

        if (currentCustomerSelection.value == searchResults.value.length - 1) {
            currentCustomerSelection.value = 0;
        } else {
            currentCustomerSelection.value++;
        }

    }

    if (e.key == 'ArrowUp') {

        if (searchResults.value.length < 1) return;

        if (currentCustomerSelection.value == 0) {
            currentCustomerSelection.value = searchResults.value.length - 1;
        } else {
            currentCustomerSelection.value--;
        }
    }

    if (e.key == 'Enter') {

        if (currentCustomerSelection.value < 0) return;

        selectCustomer(currentCustomerSelection.value);

    }
}

const selectCustomer = (index) => {

    const currentCustomer = searchResults.value[index];

    store.currentCustomer = {

        ID: currentCustomer.ID,
        name: currentCustomer['display_name']

    }

    currentCustomerSelection.value = -1;
    isCustomerSelection.value = false;
    searchResults.value = [];
    input.value.value = '';
    store.state = 'tracking-code';

}

onMounted(async () => {
    const response = await fetch('/api/customers');
    customers = await response.json();
})

const search = () => {
    searchResults.value = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
}
</script>
<style scoped></style>