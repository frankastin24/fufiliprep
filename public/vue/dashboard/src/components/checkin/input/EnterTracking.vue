<template>
    <div class="input">
        <input type="text" @keydown="onKeyDown" placeholder="Scan tracking code..." v-model="packageCode" />
    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'

const searchQuery = ref('')

let customers = [];
const searchResults = ref([]);
const currentCustomerSelection = ref(-1);
const onKeyDown = (e) => {

    if (e.key == 'Enter') {

        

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