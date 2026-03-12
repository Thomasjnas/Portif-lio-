import { createRouter, createWebHistory } from 'vue-router'
import ProgramadorPage from '../pages/ProgramadorPage.vue'
import ProfessorPage from '../pages/ProfessorPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/programador',
  },
  {
    path: '/programador',
    name: 'programador',
    component: ProgramadorPage,
  },
  {
    path: '/professor',
    name: 'professor',
    component: ProfessorPage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router