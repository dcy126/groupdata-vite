import { createRouter, createWebHistory } from 'vue-router'

const components=['yuanshi','wujiang','wanjia','zongti','fengge','fenxi','fenxi2','fenxi3'];
const routers=components.map(com=> {
  return {
    path:`/${com}`,
    name:com,
    component: () => import(`../components/${com}.vue`)
  }
});

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import("../components/wanjia.vue")
    },
    ...routers
  ]
});

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [
//     {
//       path: '/',
//       name: 'home',
//       component: () => import("../components/wanjia.vue")
//     },
//     {
//       path: '/yuanshi',
//       name: 'yuanshi',
//       component: () => import("../components/yuanshi.vue")
//     },
//     {
//       path: '/wujiang',
//       name: 'wujiang',
//       component: () => import("../components/wujiang.vue")
//     },
//     {
//       path: '/wanjia',
//       name: 'wanjia',
//       component: () => import("../components/wanjia.vue")
//     },
//     {
//       path: '/zongti',
//       name: 'zongti',
//       component: () => import("../components/zongti.vue")
//     },
//     {
//       path: '/fengge',
//       name: 'fengge',
//       component: () => import("../components/fengge.vue")
//     },
//   ]
// })

export default router
