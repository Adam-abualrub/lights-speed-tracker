<script setup>
import { RouterLink, RouterView } from 'vue-router'

</script>

<template>
  <RouterView />
  <main class="flex flex-col bg-gray-100 text-black max-w-[420px] mx-auto p-4 rounded-3xl">
    <h1 class="m-0 text-3xl font-bold">Transaction</h1>
    <h2 class="my-2 font-thin">Newest first . swipe-free delete</h2>
    <div class="mt-2 flex flex-col gap-4">
      <div class= "bg-white rounded-xl p-3">
        <p>Nasi goreng</p>
        <p class="font-thin">Food . Today</p>
        <p>Rp 25.000</p>
      </div>
      <div class= "bg-white rounded-xl p-3">
        <p>Bus fare</p>
        <p class="font-thin">Transport . Today</p>
        <p>Rp 15.000</p>
      </div>
      <div class= "bg-white rounded-xl p-3">
        <p>Vitamins</p>
        <p class="font-thin">Health . Yesterday</p>
        <p>Rp 135.000</p>
      </div>
    </div>

    <div class="mt-6 flex flex-row justify-around  border-red-300 border-2 rounded-xl py-2">
      <p class="text-red-500">Delete transaction</p>
      <p class="text-red-500">Delete</p>
    </div>
    <h2 class="mt-4 font-thin text-sm text-gray-500">Deleting updates totals instantly</h2>
  </main>
</template>