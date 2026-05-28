import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'ModelView',
          component: () => import('@/views/ModelView.vue'),
          meta: { title: '装备维修保障系统' },
        },
      ],
    },
  ],
})

export default router
