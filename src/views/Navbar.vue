<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
  <main class="flex flex-row flex-grow h-24 justify-center items-center w-full border-2 border-blue-500 absolute bottom-0 bg-green-600 text-white rounded-tr-3xl rounded-tl-3xl">
    <h1>Transactions</h1>
    <h1>Home</h1>
    <h1>Budget</h1>
  </main>
</template>