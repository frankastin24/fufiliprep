<template>
    <div class="products">
        <table>
            
            <thead>
                <tr>
                    <th></th>
                    <th>Product</th>
                    <th>Condition</th>
                    <th>Quantity</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="product in store.checkInProducts" :key="product.id">
                    <td><img width="50" :src="`/public/product-images/${product.image}`" alt="Product Image" class="product-image"></td>
                    <td>{{ product.name }}</td>
                    <td>{{ product.condition }}</td>
                    <td>{{ product.quantity }}</td>
                </tr>
            </tbody>

        </table>
    </div>
</template>
<script setup>

import { useAppStore } from '../../store/appStore.js';
const store = useAppStore();

</script>