<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Productos from './components/Productos.vue'
import Footer from './components/Footer.vue'
import Cart from './components/Cart.vue'
import Beneficios from './components/Beneficios.vue'
</script>

<template>
  <Navbar />
  <Hero />
  <Beneficios />
  <Productos />
  <Footer />
  <Cart />

  <!-- BOTÓN WHATSAPP -->
  <a
    href="https://wa.me/51999999999"
    target="_blank"
    class="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
  >
    💬
  </a>
</template>
