<template>
  <div class="sidebar">
    <img width="100" src="../img/logo.svg"/>
    <h2>Fulfiliprep</h2>
    <ul>
      <li @click="store.state = 'home'">Home</li>
      <li @click="store.state = 'inventory'">Inventory</li>
      <li @click="store.state = 'check-in'">Check In</li>
      <li @click="store.state = 'customers'">Customers</li>
    </ul>
  </div>    
</template>
<script setup>
import { useAppStore } from '../store/appStore.js';
const store = useAppStore();
</script>
<style scoped></style>