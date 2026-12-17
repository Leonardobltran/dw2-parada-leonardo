<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import ErrorBanner from '../components/ErrorBanner.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import { actualizarGenerador, crearGenerador, getGeneradorById } from '../services/api';

const route = useRoute();
const router = useRouter();
const isEditing = computed(() => Boolean(route.params.id));
const loading = ref(false);
const saving = ref(false);
const error = ref('');
const form = reactive({
  nombre: '',
  costoBase: '',
  produccionPorSegundo: '',
  cantidadComprada: 0,
  icono: '🍪',
  descripcion: '',
  activo: true
});

async function loadGenerator() {
  if (!isEditing.value) return;

  loading.value = true;
  error.value = '';
  try {
    const generator = await getGeneradorById(route.params.id);
    Object.assign(form, generator);
  } catch (requestError) {
    error.value = 'No se pudo cargar este generador. Puede que ya no exista.';
    console.error('Error al cargar el generador:', requestError);
  } finally {
    loading.value = false;
  }
}

function validateForm() {
  if (!form.nombre.trim() || !String(form.costoBase).trim() ||
      !String(form.produccionPorSegundo).trim() || !form.descripcion.trim()) {
    error.value = 'Completa todos los campos obligatorios antes de guardar.';
    return false;
  }

  if (!Number.isFinite(Number(form.costoBase)) || Number(form.costoBase) <= 0 ||
      !Number.isFinite(Number(form.produccionPorSegundo)) || Number(form.produccionPorSegundo) <= 0) {
    error.value = 'El costo y la producción deben ser números mayores que cero.';
    return false;
  }

  if (!Number.isInteger(Number(form.cantidadComprada)) || Number(form.cantidadComprada) < 0) {
    error.value = 'La cantidad comprada debe ser un número entero igual o mayor que cero.';
    return false;
  }

  return true;
}

async function saveGenerator() {
  error.value = '';
  if (!validateForm()) return;

  saving.value = true;
  const payload = {
    nombre: form.nombre.trim(),
    costoBase: Number(form.costoBase),
    produccionPorSegundo: Number(form.produccionPorSegundo),
    cantidadComprada: Number(form.cantidadComprada),
    icono: form.icono.trim() || '🍪',
    descripcion: form.descripcion.trim(),
    activo: Boolean(form.activo)
  };

  try {
    if (isEditing.value) {
      await actualizarGenerador(route.params.id, {
        ...payload,
        id: form.id
      });
    } else {
      await crearGenerador(payload);
    }
    await router.push({ name: 'catalogo' });
  } catch (requestError) {
    error.value = isEditing.value
      ? 'No se pudieron guardar los cambios. Revisa la conexión e inténtalo de nuevo.'
      : 'No se pudo crear el generador. Revisa la conexión e inténtalo de nuevo.';
    console.error('Error al guardar el generador:', requestError);
  } finally {
    saving.value = false;
  }
}

onMounted(loadGenerator);
</script>

<template>
  <section class="page-view form-page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">{{ isEditing ? 'Actualiza tu equipamiento' : 'Amplía tu negocio' }}</p>
        <h1>{{ isEditing ? 'Editar generador' : 'Nuevo generador' }}</h1>
        <p class="page-intro">Define sus características para incorporarlo a la fábrica.</p>
      </div>
      <RouterLink class="button button-quiet" to="/catalogo">Volver al catálogo</RouterLink>
    </div>

    <ErrorBanner :message="error" />
    <LoadingSpinner v-if="loading" label="Cargando generador…" />

    <form v-else class="panel generator-form" @submit.prevent="saveGenerator">
      <div class="form-grid">
        <div class="form-field">
          <label for="nombre">Nombre <span aria-hidden="true">*</span></label>
          <input id="nombre" v-model="form.nombre" type="text" maxlength="60" required autocomplete="off" placeholder="Ej. Horno industrial">
        </div>

        <div class="form-field">
          <label for="icono">Icono o emoji</label>
          <input id="icono" v-model="form.icono" type="text" maxlength="8" autocomplete="off" placeholder="🍪">
        </div>

        <div class="form-field">
          <label for="costoBase">Costo base (galletas) <span aria-hidden="true">*</span></label>
          <input id="costoBase" v-model="form.costoBase" type="number" min="0.01" step="0.01" required inputmode="decimal" placeholder="100">
        </div>

        <div class="form-field">
          <label for="produccionPorSegundo">Producción por segundo (CPS) <span aria-hidden="true">*</span></label>
          <input id="produccionPorSegundo" v-model="form.produccionPorSegundo" type="number" min="0.01" step="0.01" required inputmode="decimal" placeholder="1">
        </div>

        <div class="form-field">
          <label for="cantidadComprada">Unidades compradas</label>
          <input id="cantidadComprada" v-model="form.cantidadComprada" type="number" min="0" step="1" inputmode="numeric">
        </div>

        <div class="form-field form-field-wide">
          <label for="descripcion">Descripción <span aria-hidden="true">*</span></label>
          <textarea id="descripcion" v-model="form.descripcion" rows="4" maxlength="240" required placeholder="¿Qué aporta este generador a tu fábrica?"></textarea>
        </div>

        <div class="form-field form-field-wide">
          <label class="checkbox-label" for="activo">
            <input id="activo" v-model="form.activo" type="checkbox">
            <span>Generador activo y disponible para la producción</span>
          </label>
        </div>
      </div>

      <div class="form-actions">
        <RouterLink class="button button-quiet" to="/catalogo">Cancelar</RouterLink>
        <button class="button button-primary" type="submit" :disabled="saving">
          {{ saving ? 'Guardando…' : isEditing ? 'Guardar cambios' : 'Crear generador' }}
        </button>
      </div>
    </form>
  </section>
</template>
