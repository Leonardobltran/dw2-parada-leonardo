import { computed, reactive, watch } from 'vue';

const STORAGE_KEY = 'cookieFactoryGame';
const savedGame = readSavedGame();

const game = reactive({
  cookies: savedGame.cookies,
  clicks: savedGame.clicks
});

function readSavedGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      cookies: Number.isFinite(saved.cookies) && saved.cookies >= 0 ? saved.cookies : 0,
      clicks: Number.isFinite(saved.clicks) && saved.clicks >= 0 ? saved.clicks : 0
    };
  } catch (error) {
    console.error('No se pudo recuperar el progreso local:', error);
    return { cookies: 0, clicks: 0 };
  }
}

watch(game, state => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}, { deep: true });

export function useGame(generators) {
  const cookiesPerSecond = computed(() =>
    generators.value.reduce((sum, generator) => {
      if (!generator.activo) return sum;
      return sum + generator.produccionPorSegundo * generator.cantidadComprada;
    }, 0)
  );

  function clickCookie() {
    game.cookies += 1;
    game.clicks += 1;
  }

  function earnCookies(amount) {
    if (Number.isFinite(amount) && amount > 0) game.cookies += amount;
  }

  function spendCookies(amount) {
    if (!Number.isFinite(amount) || amount <= 0 || amount > game.cookies) return false;
    game.cookies -= amount;
    return true;
  }

  function resetGame() {
    game.cookies = 0;
    game.clicks = 0;
  }

  return {
    game,
    cookiesPerSecond,
    clickCookie,
    earnCookies,
    spendCookies,
    resetGame
  };
}

export function formatNumber(value) {
  return new Intl.NumberFormat('es', {
    maximumFractionDigits: value < 100 ? 1 : 0
  }).format(value);
}
