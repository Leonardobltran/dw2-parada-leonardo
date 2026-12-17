import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import CatalogView from '../views/CatalogView.vue';
import GeneratorFormView from '../views/GeneratorFormView.vue';
import StatisticsView from '../views/StatisticsView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalogo', name: 'catalogo', component: CatalogView },
    { path: '/nuevo', name: 'nuevo', component: GeneratorFormView },
    { path: '/editar/:id', name: 'editar', component: GeneratorFormView, props: true },
    { path: '/estadisticas', name: 'estadisticas', component: StatisticsView },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
