import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import ("../pages/HomeView.vue")
    },
    {
      path: "/gallery",
      name: "gallery",
      component: () => import ("../pages/GalleryView.vue")
    },
    {
      path: "/contacts",
      name: "contacts",
      component: () => import ("../pages/ContactsView.vue")
    },
    {
      path: "/login",
      name: "login",
      component: () => import ("../pages/LoginView.vue")
    },
    {
      path: "/register",
      name: "register",
      component: () => import ("../pages/RegisterView.vue")
    },

  ],
})

export default router
