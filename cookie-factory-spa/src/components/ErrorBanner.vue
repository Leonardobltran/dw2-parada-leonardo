<script setup>
defineProps({
  message: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <div v-if="message" class="error-banner" role="alert">
    <span class="error-icon" aria-hidden="true">!</span>
    <div>
      <strong>No se pudo completar la operación</strong>
      <p>{{ message }}</p>
      <small>Comprueba que JSON Server esté activo en el puerto 3000.</small>
    </div>
  </div>
</template>
