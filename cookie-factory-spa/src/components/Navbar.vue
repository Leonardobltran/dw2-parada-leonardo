<script setup>
import { RouterLink } from 'vue-router';

const links = [
  { to: '/', label: 'Juego', icon: '🍪', exact: true },
  { to: '/catalogo', label: 'Catálogo', icon: '🏪' },
  { to: '/estadisticas', label: 'Estadísticas', icon: '📊' }
];
</script>

<template>
  <header class="site-header">
    <RouterLink class="brand" to="/" aria-label="Cookie Factory, ir al juego">
      <span class="brand-icon" aria-hidden="true">🍪</span>
      <span class="brand-copy">
        <strong>Cookie Factory</strong>
        <small>Tu taller de galletas</small>
      </span>
    </RouterLink>

    <nav class="main-nav" aria-label="Navegación principal">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        :exact-active-class="link.exact ? 'nav-link-active' : undefined"
        class="nav-link"
        active-class="nav-link-active"
      >
        <span aria-hidden="true">{{ link.icon }}</span>
        {{ link.label }}
      </RouterLink>
      <RouterLink class="nav-create" to="/nuevo">
        <span aria-hidden="true">＋</span>
        <span class="create-label">Nuevo generador</span>
        <span class="create-short" aria-hidden="true">Nuevo</span>
      </RouterLink>
    </nav>
  </header>
</template>
