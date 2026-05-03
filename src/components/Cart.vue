<script setup>
import { cart } from '../store/cart'
</script>

<template>
  <div class="fixed top-20 right-5 bg-gray-900 text-white p-4 rounded w-64 shadow-lg">
    <h3 class="font-bold mb-2">Carrito</h3>

    <div v-if="cart.items.length === 0">Vacío</div>

    <div v-for="(item, i) in cart.items" :key="i" class="flex justify-between items-center mb-2">
      <span>{{ item.name }}</span>
      <span>S/ {{ item.price }}</span>

      <button @click="cart.remove(i)" class="text-red-400 hover:text-red-600">✕</button>
    </div>

    <hr class="my-2 border-gray-700" />

    <div class="flex justify-between font-bold">
      <span>Total:</span>
      <span>S/ {{ cart.total }}</span>
    </div>
  </div>
</template>
