import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import("../components/wanjia.vue")
    },
    {
      path: '/yuanshi',
      name: 'yuanshi',
      component: () => import("../components/yuanshi.vue")
    },
    {
      path: '/wujiang',
      name: 'wujiang',
      component: () => import("../components/wujiang.vue")
    },
    {
      path: '/wanjia',
      name: 'wanjia',
      component: () => import("../components/wanjia.vue")
    },
    {
      path: '/fengge',
      name: 'fengge',
      component: () => import("../components/fengge.vue")
    },
  ]
})

export default router
