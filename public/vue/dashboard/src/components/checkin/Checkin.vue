<template>
  <div class="checkin">
    <h1>Check In</h1>
    <div class="flex">

      <div class="left">
        <SelectCustomer v-if="store.checkIn.state == 'customer'" />
        <EnterTracking v-if="store.checkIn.state == 'tracking'" />
        <ProductCard v-if="store.checkIn.state == 'confirm-product'" />
      </div>
      
      <div class="right">
        <Products />
      </div>
    
    </div>
  </div>
</template>

<script setup>
import SelectCustomer from './input/SelectCustomer.vue';
import EnterTracking from './input/EnterTracking.vue';
import Products from './Products.vue';
import ProductCard from './ProductCard.vue';
import { useAppStore } from '../../store/appStore.js';
const store = useAppStore();

</script>