import { createRouter, createWebHistory } from 'vue-router'
import RoutineListView from '@/views/RoutineListView.vue'
import RoutineCreateView from '@/views/RoutineCreateView.vue'
import RoutineEditView from '@/views/RoutineEditView.vue'
import RoutineActiveView from '@/views/RoutineActiveView.vue'
import WhatsNewView from '@/views/WhatsNewView.vue'
import AuthView from '@/views/AuthView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'routines',
      component: RoutineListView,
    },
    {
      path: '/create',
      name: 'routine-create',
      component: RoutineCreateView,
    },
    {
      path: '/routine/:id/edit',
      name: 'routine-edit',
      component: RoutineEditView,
    },
    {
      path: '/routine/:id',
      name: 'routine-active',
      component: RoutineActiveView,
    },
    {
      path: '/whats-new',
      name: 'whats-new',
      component: WhatsNewView,
    },
    {
      path: '/sign-in',
      name: 'sign-in',
      component: AuthView,
    },
  ],
})

export default router
