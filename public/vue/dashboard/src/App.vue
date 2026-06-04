<template>
    <section class="dash flex">
        <Sidebar />
        <div class="content">
            <Checkin v-if="store.state === 'check-in'" />
        </div>
    </section>
</template>
<script setup>
import { useAppStore } from './store/appStore.js';
import Sidebar from './components/Sidebar.vue';
import Checkin from './components/checkin/Checkin.vue';

const store = useAppStore();
console.log(store.state);
</script>