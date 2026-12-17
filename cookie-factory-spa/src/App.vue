<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div class="app-shell">
    <Navbar />
    <main id="main-content" class="main-content">
      <RouterView />
    </main>
    <footer class="site-footer">
      <span>Cookie Factory</span>
      <span>Hecho con paciencia y chispas de chocolate.</span>
    </footer>
  </div>
</template>
