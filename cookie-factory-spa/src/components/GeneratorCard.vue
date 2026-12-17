<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { formatNumber } from '../composables/useGame';

const props = defineProps({
  generator: {
    type: Object,
    required: true
  },
  cookies: {
    type: Number,
    default: 0
  },
  showBuy: {
    type: Boolean,
    default: false
  },
  showDelete: {
    type: Boolean,
    default: false
  },
  busy: {
    type: Boolean,
    default: false
  }
});

defineEmits(['comprar', 'eliminar']);

const nextCost = computed(() =>
  Math.ceil(props.generator.costoBase * Math.pow(1.15, props.generator.cantidadComprada))
);
const canBuy = computed(() =>
  props.generator.activo && props.cookies >= nextCost.value && !props.busy
);
</script>

<template>
  <article class="generator-card" :class="{ 'generator-inactive': !generator.activo }">
    <div class="generator-icon" aria-hidden="true">{{ generator.icono || '🍪' }}</div>
    <div class="generator-details">
      <div class="generator-title-row">
        <h3>{{ generator.nombre }}</h3>
        <span v-if="!generator.activo" class="status-pill status-paused">Pausado</span>
        <span v-else class="status-pill">Activo</span>
      </div>
      <p class="generator-description">{{ generator.descripcion }}</p>
      <div class="generator-meta">
        <span>{{ formatNumber(generator.produccionPorSegundo) }} CPS / unidad</span>
        <span>{{ generator.cantidadComprada }} en propiedad</span>
      </div>
    </div>

    <div class="generator-actions">
      <template v-if="showBuy">
        <span class="generator-price">🍪 {{ formatNumber(nextCost) }}</span>
        <button
          class="button button-small button-primary"
          type="button"
          :disabled="!canBuy"
          :aria-label="`Comprar ${generator.nombre} por ${formatNumber(nextCost)} galletas`"
          @click="$emit('comprar', generator)"
        >
          {{ busy ? 'Comprando…' : 'Comprar' }}
        </button>
      </template>
      <template v-else>
        <RouterLink
          class="button button-small button-quiet"
          :to="{ name: 'editar', params: { id: generator.id } }"
        >
          Editar
        </RouterLink>
        <button
          v-if="showDelete"
          class="button button-small button-danger"
          type="button"
          :disabled="busy"
          :aria-label="`Eliminar ${generator.nombre}`"
          @click="$emit('eliminar', generator)"
        >
          {{ busy ? 'Eliminando…' : 'Eliminar' }}
        </button>
      </template>
    </div>
    <span v-if="showBuy" class="owned-count" :aria-label="`${generator.cantidadComprada} comprados`">
      {{ generator.cantidadComprada }}
    </span>
  </article>
</template>
