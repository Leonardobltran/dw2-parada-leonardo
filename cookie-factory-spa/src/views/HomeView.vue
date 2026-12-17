<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import CookieButton from '../components/CookieButton.vue';
import ErrorBanner from '../components/ErrorBanner.vue';
import GeneratorCard from '../components/GeneratorCard.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import { useGame, formatNumber } from '../composables/useGame';
import { actualizarGenerador, getGeneradores } from '../services/api';

const generators = ref([]);
const loading = ref(false);
const buyingId = ref(null);
const error = ref('');
const notice = ref('');
const { game, cookiesPerSecond, clickCookie, earnCookies, spendCookies } = useGame(generators);

const availableGenerators = computed(() =>
  generators.value.filter(generator => generator.activo)
);

let productionTimer;
let saveTimer;

async function loadGenerators() {
  loading.value = true;
  error.value = '';
  try {
    generators.value = await getGeneradores();
  } catch (requestError) {
    error.value = 'No se pudo cargar la fábrica. Inicia la API local e inténtalo de nuevo.';
    console.error('Error al cargar generadores:', requestError);
  } finally {
    loading.value = false;
  }
}

async function buyGenerator(generator) {
  const cost = Math.ceil(generator.costoBase * Math.pow(1.15, generator.cantidadComprada));
  if (game.cookies < cost || !generator.activo) return;
  if (!spendCookies(cost)) return;

  buyingId.value = generator.id;
  error.value = '';
  notice.value = '';
  try {
    const updated = await actualizarGenerador(generator.id, {
      ...generator,
      cantidadComprada: generator.cantidadComprada + 1
    });
    const index = generators.value.findIndex(item => item.id === generator.id);
    if (index !== -1) generators.value[index] = updated;
    notice.value = `${updated.nombre} se ha añadido a la fábrica.`;
  } catch (requestError) {
    earnCookies(cost);
    error.value = 'No se pudo comprar el generador. Tu saldo no ha cambiado.';
    console.error('Error al comprar generador:', requestError);
  } finally {
    buyingId.value = null;
  }
}

function resetCookies() {
  if (!window.confirm('¿Reiniciar las galletas y los clics? Las mejoras de la API se conservarán.')) return;
  game.cookies = 0;
  game.clicks = 0;
}

onMounted(() => {
  loadGenerators();
  productionTimer = window.setInterval(() => earnCookies(cookiesPerSecond.value), 1000);
  saveTimer = window.setInterval(() => {
    localStorage.setItem('cookieFactoryGame', JSON.stringify(game));
  }, 5000);
});

onUnmounted(() => {
  window.clearInterval(productionTimer);
  window.clearInterval(saveTimer);
});
</script>

<template>
  <section class="page-view">
    <div class="page-heading home-heading">
      <div>
        <p class="eyebrow">Pequeños clics, grandes hornadas</p>
        <h1>Tu fábrica está en marcha</h1>
        <p class="page-intro">Hornea galletas, invierte en generadores y haz crecer tu negocio.</p>
      </div>
      <button class="button button-quiet reset-button" type="button" aria-label="Reiniciar galletas y clics" @click="resetCookies">
        Reiniciar partida
      </button>
    </div>

    <ErrorBanner :message="error" />
    <p v-if="notice" class="success-banner" role="status">{{ notice }}</p>

    <div class="home-grid">
      <section class="game-panel panel" aria-label="Producción de galletas">
        <div class="cookie-balance">
          <span class="balance-icon" aria-hidden="true">🍪</span>
          <div>
            <span class="metric-label">Saldo de la fábrica</span>
            <strong>{{ formatNumber(Math.floor(game.cookies)) }}</strong>
            <span>galletas disponibles</span>
          </div>
        </div>

        <div class="production-metric">
          <span class="metric-dot" aria-hidden="true"></span>
          <span>{{ formatNumber(cookiesPerSecond) }} galletas por segundo</span>
        </div>

        <CookieButton @click="clickCookie" />
        <p class="click-hint">Cada toque hornea una galleta. ¡Pruébalo!</p>

        <div class="game-stats">
          <div>
            <span class="metric-label">Clics de horneado</span>
            <strong>{{ formatNumber(game.clicks) }}</strong>
          </div>
          <div>
            <span class="metric-label">Generadores en uso</span>
            <strong>{{ formatNumber(generators.reduce((total, item) => total + item.cantidadComprada, 0)) }}</strong>
          </div>
        </div>
      </section>

      <section class="shop-panel panel" aria-labelledby="shop-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Mejora tu producción</p>
            <h2 id="shop-title">Tienda de generadores</h2>
          </div>
          <RouterLink class="text-link" to="/catalogo">Ver catálogo <span aria-hidden="true">→</span></RouterLink>
        </div>

        <LoadingSpinner v-if="loading" label="Cargando generadores…" />
        <div v-else-if="availableGenerators.length" class="generator-list">
          <GeneratorCard
            v-for="generator in availableGenerators"
            :key="generator.id"
            :generator="generator"
            :cookies="game.cookies"
            :busy="buyingId === generator.id"
            show-buy
            @comprar="buyGenerator"
          />
        </div>
        <div v-else-if="!error" class="empty-state">
          <span aria-hidden="true">🧁</span>
          <p>La tienda está vacía por ahora.</p>
        </div>
      </section>
    </div>
  </section>
</template>
