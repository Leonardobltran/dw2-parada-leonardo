<script setup>
import { computed, onMounted, ref } from 'vue';
import ErrorBanner from '../components/ErrorBanner.vue';
import GeneratorCard from '../components/GeneratorCard.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import { formatNumber } from '../composables/useGame';
import { getGeneradores } from '../services/api';

const generators = ref([]);
const loading = ref(false);
const error = ref('');

const totalProduction = computed(() =>
  generators.value.reduce((sum, generator) =>
    sum + (generator.activo ? generator.cantidadComprada * generator.produccionPorSegundo : 0), 0
  )
);
const totalUnits = computed(() =>
  generators.value.reduce((sum, generator) => sum + generator.cantidadComprada, 0)
);
const activeGenerators = computed(() =>
  generators.value.filter(generator => generator.activo)
);
const productionRanking = computed(() =>
  [...generators.value]
    .map(generator => ({
      ...generator,
      productionTotal: generator.activo
        ? generator.cantidadComprada * generator.produccionPorSegundo
        : 0
    }))
    .sort((first, second) => second.productionTotal - first.productionTotal)
);

async function loadStatistics() {
  loading.value = true;
  error.value = '';
  try {
    generators.value = await getGeneradores();
  } catch (requestError) {
    error.value = 'No se pudieron cargar las estadísticas. Comprueba que JSON Server esté activo.';
    console.error('Error al cargar estadísticas:', requestError);
  } finally {
    loading.value = false;
  }
}

onMounted(loadStatistics);
</script>

<template>
  <section class="page-view">
    <div class="page-heading">
      <div>
        <p class="eyebrow">El pulso de la producción</p>
        <h1>Estadísticas</h1>
        <p class="page-intro">Consulta el rendimiento actual de todos tus generadores.</p>
      </div>
    </div>

    <ErrorBanner :message="error" />
    <LoadingSpinner v-if="loading" label="Calculando estadísticas…" />

    <template v-else-if="!error">
      <section class="stats-grid" aria-label="Resumen de producción">
        <article class="stat-card stat-highlight">
          <span class="stat-icon" aria-hidden="true">⚡</span>
          <div>
            <span class="metric-label">Producción total</span>
            <strong>{{ formatNumber(totalProduction) }}</strong>
            <span class="stat-caption">galletas por segundo</span>
          </div>
        </article>
        <article class="stat-card">
          <span class="stat-icon" aria-hidden="true">🏭</span>
          <div>
            <span class="metric-label">Unidades instaladas</span>
            <strong>{{ formatNumber(totalUnits) }}</strong>
            <span class="stat-caption">generadores comprados</span>
          </div>
        </article>
        <article class="stat-card">
          <span class="stat-icon" aria-hidden="true">🧰</span>
          <div>
            <span class="metric-label">Catálogo activo</span>
            <strong>{{ formatNumber(activeGenerators.length) }}</strong>
            <span class="stat-caption">de {{ generators.length }} tipos disponibles</span>
          </div>
        </article>
      </section>

      <section class="panel ranking-panel" aria-labelledby="ranking-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">De mayor a menor aporte</p>
            <h2 id="ranking-title">Producción por generador</h2>
          </div>
          <span class="subtle-count">{{ productionRanking.length }} equipos</span>
        </div>
        <div v-if="productionRanking.length" class="generator-list">
          <GeneratorCard
            v-for="generator in productionRanking"
            :key="generator.id"
            :generator="generator"
          />
        </div>
        <p v-else class="empty-state">Todavía no hay generadores en el catálogo.</p>
      </section>
    </template>
  </section>
</template>
