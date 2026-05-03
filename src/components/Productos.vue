<script setup>
import { cart } from '../store/cart'

import audifonos from '../assets/audifonos.jpg'
import mouse from '../assets/mouse.jpg'
import teclado from '../assets/teclado.jpg'

const addToCart = (product) => {
  cart.add(product)

  alert('Producto agregado al carrito 🛒')
}
</script>

<template>
  <section id="productos" class="bg-gray-950 text-white py-20">
    <h2 class="text-3xl font-bold text-center mb-12">Productos Destacados</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
      <!-- PRODUCTO 1 -->
      <div
        data-aos="fade-up"
        class="bg-gray-900 rounded-xl overflow-hidden shadow-lg transition duration-500 ease-in-out hover:scale-105 hover:shadow-2xl"
      >
        <img :src="audifonos" class="w-full h-48 object-cover" />

        <div class="p-4 text-center">
          <h3 class="font-semibold text-lg">Audífonos Gamer</h3>
          <p class="text-green-400 font-bold">S/ 99</p>

          <button
            @click="addToCart({ name: 'Audífonos Gamer', price: 99 })"
            class="mt-3 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Comprar
          </button>
        </div>
      </div>

      <!-- PRODUCTO 2 -->
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        class="bg-gray-900 rounded-xl overflow-hidden shadow-lg transition duration-500 ease-in-out hover:scale-105 hover:shadow-2xl"
      >
        <img :src="mouse" class="w-full h-48 object-cover" />

        <div class="p-4 text-center">
          <h3 class="font-semibold text-lg">Mouse RGB</h3>
          <p class="text-green-400 font-bold">S/ 79</p>

          <button
            @click="addToCart({ name: 'Mouse RGB', price: 79 })"
            class="mt-3 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Comprar
          </button>
        </div>
      </div>

      <!-- PRODUCTO 3 -->
      <div
        data-aos="fade-up"
        data-aos-delay="200"
        class="bg-gray-900 rounded-xl overflow-hidden shadow-lg transition duration-500 ease-in-out hover:scale-105 hover:shadow-2xl"
      >
        <img :src="teclado" class="w-full h-48 object-cover" />

        <div class="p-4 text-center">
          <h3 class="font-semibold text-lg">Teclado Mecánico</h3>
          <p class="text-green-400 font-bold">S/ 150</p>

          <button
            @click="addToCart({ name: 'Teclado Mecánico', price: 150 })"
            class="mt-3 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
