<script setup>
import { cart } from '../store/cart'
</script>

<template>
  <nav
    class="flex justify-between items-center px-8 py-4 bg-gray-900 text-white border-b border-gray-700"
  >
    <h1 class="text-xl font-bold text-green-400">TecnoStore</h1>

    <div class="flex items-center gap-6">
      <ul class="hidden md:flex gap-6">
        <li class="hover:text-green-400 cursor-pointer">Inicio</li>
        <li class="hover:text-green-400 cursor-pointer">Productos</li>
        <li class="hover:text-green-400 cursor-pointer">Contacto</li>
      </ul>

      <!-- ICONO CARRITO -->
      <div class="relative">
        🛒

        <!-- CONTADOR -->
        <span
          v-if="cart.items.length > 0"
          class="absolute -top-2 -right-2 bg-green-500 text-xs px-2 py-1 rounded-full"
        >
          {{ cart.items.length }}
        </span>
      </div>
    </div>
  </nav>
</template>
