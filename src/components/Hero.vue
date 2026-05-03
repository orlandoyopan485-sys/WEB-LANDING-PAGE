<script setup>
const scrollToProducts = () => {
  const section = document.getElementById('productos')
  section?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    class="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
  >
    <!-- Imagen de fondo -->
    <img 
      src="https://images.unsplash.com/photo-1518770660439-4636190af475"
      class="absolute w-full h-full object-cover"
    />

    <!-- Overlay oscuro -->
    <div class="absolute w-full h-full bg-black/60"></div>

    <!-- Contenido -->
    <div class="relative z-10 animate-fadeIn px-6">

      <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Tecnología que impulsa tu mundo
      </h1>

      <p class="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
        Descubre productos tecnológicos de última generación con calidad garantizada y precios competitivos
      </p>

      <button 
        @click="scrollToProducts"
        class="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg text-lg transition duration-300 shadow-lg"
      >
        Explorar tienda
      </button>

    </div>
  </section>
</template>

<style>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 1s ease-out;
}
</style>