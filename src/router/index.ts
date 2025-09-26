import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/AppLayout.vue'),
      children: [
        {
          path: '',
          name: 'todo-list',
          component: () => import('../views/TodoListView.vue'),
        },
        {
          path: 'todos/:id',
          name: 'todo-detail',
          component: () => import('../views/TodoDetailView.vue'),
          props: true,
        },
      ],
    },
    {
      path: '/error-boundary',
      name: 'error-boundary',
      component: () => import('../views/ErrorBoundaryView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router
