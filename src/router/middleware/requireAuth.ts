import { getMeFn } from '@/api/authApi';
import type { NavigationGuardNext } from 'vue-router';
import router from '..';

export default async function requireAuth({
  next,
  authStore,
}: {
  next: NavigationGuardNext;
  authStore: any;
}) {
  try {
    if (localStorage.getItem('token') == null) {
      return next({
        name: 'login',
      });
    }
  } catch (error) {
    document.location.href = '/';
  }
  return next();
}