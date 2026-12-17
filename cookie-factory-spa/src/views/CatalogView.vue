<script setup>
import { computed, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import ErrorBanner from '../components/ErrorBanner.vue';
import GeneratorCard from '../components/GeneratorCard.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import { eliminarGenerador, getGeneradores } from '../services/api';

const generators = ref([]);
const searchQuery = ref('');
const loading = ref(false);
const deletingId = ref(null);
const error = ref('');
const notice = ref('');

const filteredGenerators = computed(() => {
  const term = searchQuery.value.trim().toLocaleLowerCase('es');
  if (!term) return generators.value;
  return generators.value.filter(generator =>
    `${generator.nombre} ${generator.descripcion}`.toLocaleLowerCase('es').includes(term)
  );
});

async function loadGenerators() {
  loading.value = true;
  error.value = '';
  try {
    generators.value = await getGeneradores();
  } catch (requestError) {
    error.value = 'No se pudo cargar el catálogo. Comprueba que JSON Server esté activo.';
    console.error('Error al cargar el catálogo:', requestError);
  } finally {
    loading.value = false;
  }
}

async function deleteGenerator(generator) {
  if (!window.confirm(`¿Eliminar "${generator.nombre}" del catálogo? Esta acción no se puede deshacer.`)) return;

  deletingId.value = generator.id;
  error.value = '';
  notice.value = '';
  try {
    await eliminarGenerador(generator.id);
    generators.value = generators.value.filter(item => item.id !== generator.id);
    notice.value = `${generator.nombre} se eliminó del catálogo.`;
  } catch (requestError) {
    error.value = `No se pudo eliminar ${generator.nombre}. Inténtalo de nuevo.`;
    console.error('Error al eliminar generador:', requestError);
  } finally {
    deletingId.value = null;
  }
}

onMounted(loadGenerators);
</script>

<template>
  <section class="page-view">
    <div class="page-heading">
      <div>
        <p class="eyebrow">Administra tus recursos</p>
        <h1>Catálogo de generadores</h1>
        <p class="page-intro">Crea, edita y organiza los equipos de tu fábrica.</p>
      </div>
      <RouterLink class="button button-primary" to="/nuevo">
        <span aria-hidden="true">＋</span> Añadir generador
      </RouterLink>
    </div>

    <ErrorBanner :message="error" />
    <p v-if="notice" class="success-banner" role="status">{{ notice }}</p>

    <section class="panel catalog-panel" aria-label="Listado de generadores">
      <div class="catalog-toolbar">
        <div>
          <h2>Todos los generadores</h2>
          <p>{{ filteredGenerators.length }} resultados</p>
        </div>
        <div class="search-field">
          <label for="generator-search">Buscar generadores</label>
          <input
            id="generator-search"
            v-model="searchQuery"
            type="search"
            placeholder="Nombre o descripción"
            autocomplete="off"
          >
        </div>
      </div>

      <LoadingSpinner v-if="loading" label="Cargando catálogo…" />
      <div v-else-if="filteredGenerators.length" class="generator-list catalog-list">
        <GeneratorCard
          v-for="generator in filteredGenerators"
          :key="generator.id"
          :generator="generator"
          :busy="deletingId === generator.id"
          show-delete
          @eliminar="deleteGenerator"
        />
      </div>
      <div v-else class="empty-state">
        <span aria-hidden="true">🔎</span>
        <p>{{ searchQuery ? 'No hay generadores que coincidan con la búsqueda.' : 'Aún no hay generadores.' }}</p>
      </div>
    </section>
  </section>
</template>
