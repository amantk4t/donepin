import {
  createRouter,
  createWebHistory,
  type NavigationGuardNext,
  type RouteLocationNormalized,
} from 'vue-router';

import { useAuthStore } from '@/stores/authStore';

import HomeView from '@/views/teams/HomeView.vue';
import TeamsView from '@/views/teams/TeamsView.vue';
import LoginView from '@/views/Auth/LoginView.vue';
import ForgotView from '@/views/Auth/ForgotView.vue';
import SignupView from '@/views/Auth/SignupView.vue';
import SignupVerifyView from '@/views/Auth/SignupVerifyView.vue';
import SignupVerifiedView from '@/views/Auth/SignupVerifiedView.vue';
import SignupDoneView from '@/views/Auth/SignupDoneView.vue';
import requireAuth from '@/router/middleware/requireAuth';
import middlewarePipeline from '@/router/middlewarePipeline';
import ResetPasswordView from '@/views/Auth/ResetPasswordView.vue';
import ResetPasswordVerifyView from '@/views/Auth/ResetPasswordVerifyView.vue';
import PasswordChangedView from '@/views/Auth/PasswordChangedView.vue';


const routes = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    component: HomeView,
    meta: {
      middleware: [requireAuth],
    },
  },
  {
    name: 'login',
    path: '/',
    component: LoginView,
  },
  {
    name: 'reset',
    path: '/reset',
    component: ForgotView,
  },
  {
    name: 'reset-verify',
    path: '/reset-verify',
    component: ResetPasswordVerifyView,
  },
  {
    name: 'reset-password',
    path: '/reset-password',
    component: ResetPasswordView,
  },
  {
    name: 'password-changed',
    path: '/password-changed',
    component: PasswordChangedView,
  },
  {
    name: 'signup',
    path: '/signup',
    component: SignupView,
  },
  {
    name: 'signup-verify',
    path: '/signup-verify',
    component: SignupVerifyView,
  },
  {
    name: 'signup-verified',
    path: '/signup-verified',
    component: SignupVerifiedView,
  },
  {
    name: 'signup-done',
    path: '/signup-done',
    component: SignupDoneView,
  },
  {
    name: 'teams',
    path: '/teams',
    component: TeamsView,
    meta: {
      group: 'Team',
      middleware: [requireAuth],
    },
  },
  {
    name: 'roles',
    path: '/roles',
    component: () => import('@/views/teams/RolesView.vue'),
    meta: {
      group: 'Team',
      middleware: [requireAuth],
    },
  },
  {

    name: 'groups',
    path: '/groups',
    component: () => import('@/views/teams/GroupsView.vue'),
    meta: {
      group: 'Team',
      middleware: [requireAuth],
    },
  },
];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
});

router.beforeEach(
  (
    to: RouteLocationNormalized,
    from: RouteLocationNormalized,
    next: NavigationGuardNext
  ) => {
    const authStore = useAuthStore();

    if (!to.meta.middleware) {
      return next();
    }
    const middleware = to.meta.middleware as any;

    const context = {
      to,
      from,
      next,
      authStore,
    };

    return middleware[0]({
      ...context,
      next: middlewarePipeline(context, middleware, 1),
    });
  }
);

export default router;
