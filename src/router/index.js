import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Transaction from '../views/Transaction.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/transaction',
      name: 'Transaction',
      component: Transaction,
    },
  ],
})

export default router
