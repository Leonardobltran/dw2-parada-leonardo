<script setup>
import { ref, computed } from 'vue'
import Tarjeta from './components/Tarjeta.vue'

const busqueda = ref('')

const generadores = ref([
  { id: 1, titulo: 'Cursor', categoria: 'Básico', costo: 15, descripcion: 'Genera clics automáticos cada segundo.' },
  { id: 2, titulo: 'Abuela', categoria: 'Básico', costo: 100, descripcion: 'Hornea galletas caseras con cariño.' },
  { id: 3, titulo: 'Horno', categoria: 'Producción', costo: 500, descripcion: 'Calor constante para lotes medianos.' },
  { id: 4, titulo: 'Granja', categoria: 'Producción', costo: 2500, descripcion: 'Cultiva ingredientes naturales a gran escala.' },
  { id: 5, titulo: 'Fábrica', categoria: 'Industrial', costo: 12000, descripcion: 'Línea de ensamblaje automatizada.' },
  { id: 6, titulo: 'Mina', categoria: 'Industrial', costo: 50000, descripcion: 'Extrae vetas profundas de chocolate puro.' },
  { id: 7, titulo: 'Laboratorio', categoria: 'Ciencia', costo: 250000, descripcion: 'Sintetiza recetas moleculares avanzadas.' },
  { id: 8, titulo: 'Portal', categoria: 'Ciencia', costo: 1500000, descripcion: 'Importa galletas desde otras dimensiones.' }
])

const generadoresFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  if (!texto) return generadores.value

  return generadores.value.filter(
    (item) =>
      item.titulo.toLowerCase().includes(texto) ||
      item.categoria.toLowerCase().includes(texto) ||
      item.descripcion.toLowerCase().includes(texto)
  )
})
</script>

<template>
  <main class="contenedor">
    <header class="encabezado">
      <h1>Generadores de Galletas</h1>
      <p>Componentes reutilizables en Vue 3 + Vite</p>
      <input
        v-model="busqueda"
        type="text"
        placeholder="Buscar por nombre, categoría o descripción..."
        class="buscador"
      />
    </header>

    <p v-if="generadoresFiltrados.length === 0" class="sin-resultados">
      No se encontraron tarjetas para "{{ busqueda }}".
    </p>

    <section v-else class="grid-tarjetas">
      <Tarjeta
        v-for="item in generadoresFiltrados"
        :key="item.id"
        :titulo="item.titulo"
        :categoria="item.categoria"
        :costo="item.costo"
        :descripcion="item.descripcion"
      />
    </section>
  </main>
</template>

<style>
body {
  margin: 0;
  background-color: #0f172a;
  color: #f8fafc;
  font-family: system-ui, -apple-system, sans-serif;
}
</style>

<style scoped>
.contenedor {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.encabezado {
  text-align: center;
  margin-bottom: 2rem;
}

.encabezado h1 {
  margin: 0 0 0.4rem 0;
  font-size: 1.9rem;
}

.encabezado p {
  margin: 0 0 1.25rem 0;
  color: #94a3b8;
}

.buscador {
  width: 100%;
  max-width: 460px;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  border: 1px solid #334155;
  background-color: #1e293b;
  color: #f8fafc;
  font-size: 0.95rem;
  outline: none;
}

.buscador:focus {
  border-color: #38bdf8;
}

.grid-tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}

.sin-resultados {
  text-align: center;
  color: #94a3b8;
  font-size: 1rem;
}
</style>