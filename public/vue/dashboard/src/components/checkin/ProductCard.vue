<template>
    <div class="product-card">

        <h2>{{store.checkIn.confirmProduct.name}}</h2>

        <img width="100" :src="store.checkIn.confirmProduct.image" />
   
    </div>
</template>
<script setup>
import { useAppStore } from '../../store/appStore.js';
const store = useAppStore();
</script>