<script setup>
defineProps({
  disabled: {
    type: Boolean,
    default: false
  }
});

defineEmits(['click']);
</script>

<template>
  <button
    class="cookie-button"
    type="button"
    :disabled="disabled"
    aria-label="Hornear una galleta"
    @click="$emit('click')"
  >
    <span class="cookie-illustration" aria-hidden="true">
      <i class="cookie-chip chip-one"></i>
      <i class="cookie-chip chip-two"></i>
      <i class="cookie-chip chip-three"></i>
      <i class="cookie-chip chip-four"></i>
      <i class="cookie-chip chip-five"></i>
      <i class="cookie-chip chip-six"></i>
    </span>
    <span class="cookie-button-label">¡Hornear!</span>
  </button>
</template>
