import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BUMDDetailView from '../views/BUMDDetailView.vue'
import DevelopmentView from '../views/DevelopmentView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/bumd/:slug',
    name: 'detail',
    component: BUMDDetailView,
    props: true
  },
  {
    path: '/pengembangan',
    name: 'development',
    component: DevelopmentView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
