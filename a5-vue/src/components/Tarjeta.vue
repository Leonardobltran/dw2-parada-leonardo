<script setup>
defineProps({
  titulo: {
    type: String,
    required: true
  },
  categoria: {
    type: String,
    required: true
  },
  costo: {
    type: Number,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  }
})
</script>

<template>
  <article class="tarjeta">
    <div class="tarjeta-header">
      <h3>{{ titulo }}</h3>
      <span class="badge">{{ categoria }}</span>
    </div>
    <p class="descripcion">{{ descripcion }}</p>
    <div class="tarjeta-footer">
      <span class="costo">Costo: {{ costo.toLocaleString('es-BO') }} galletas</span>
    </div>
  </article>
</template>

<style scoped>
.tarjeta {
  background-color: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.tarjeta:hover {
  transform: translateY(-3px);
  border-color: #38bdf8;
}

.tarjeta-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.tarjeta-header h3 {
  margin: 0;
  font-size: 1.15rem;
  color: #f8fafc;
}

.badge {
  background-color: #0284c7;
  color: #f0f9ff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

.descripcion {
  color: #cbd5e1;
  font-size: 0.92rem;
  margin: 0 0 1rem 0;
}

.tarjeta-footer {
  border-top: 1px solid #334155;
  padding-top: 0.75rem;
}

.costo {
  color: #38bdf8;
  font-weight: 600;
  font-size: 0.9rem;
}
</style>