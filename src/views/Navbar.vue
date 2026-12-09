<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Tranicon from '/src/assets/transaction-icon.svg'
import Homeicon from '/src/assets/home-icon.svg'
import Budgeticon from '/src/assets/budget-icon.svg'
</script>

<template>
  <RouterView />
  <main class="flex sticky bottom-0  flex-row flex-grow h-24 justify-center items-center justify-evenly w-full border-2 border-blue-500 absolute bottom-0 bg-green-600 text-white rounded-tr-3xl rounded-tl-3xl">
    <img :src="Tranicon" class="w-8 text-white"/>
    <img :src="Homeicon" class="w-8"/>
    <img :src="Budgeticon" class="w-8"/> 
  </main>
</template>
