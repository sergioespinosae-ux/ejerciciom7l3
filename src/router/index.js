import { createRouter, createWebHistory } from 'vue-router';
import store from '../store'; // Importamos el store para revisar la sesión
import AppLogin from '../components/AppLogin.vue';
import UserDashboard from '../components/UserDashboard.vue';

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: AppLogin
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: UserDashboard,
    // Marcamos esta ruta como protegida
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// GUARD GLOBAL: Se ejecuta antes de cada navegación
router.beforeEach((to, from, next) => {
  // Accedemos al estado del módulo 'auth'
  const isAuthenticated = store.state.auth.auth;

  // Si la ruta requiere auth y el usuario no está logueado
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next('/login'); // Redirigir al Login
  } else {
    next(); // Permitir el acceso
  }
});

export default router;
