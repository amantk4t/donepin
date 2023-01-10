import type { IUser } from '@/api/types';
import { defineStore } from 'pinia';

export type AuthStoreState = {
  authUser: IUser | null;
  isLogedIn: boolean;
  token: string;
  email: string;
  resetToken: number;
};

export const useAuthStore = defineStore({
  id: 'authStore',
  state: () =>
  ({
    authUser: null,
    isLogedIn: false,
    token: localStorage.getItem('token'),
    email: "",
    resetToken: 0
  } as AuthStoreState),
  getters: {},
  actions: {
    setAuthUser(user: IUser | null) {
      this.authUser = user;
    },

    setEmail(email: string) {
      this.email = email;
    },

    setLogedIn(isLogedIn: boolean) {
      this.isLogedIn = isLogedIn;
    },

    setToken(token: string) {
      localStorage.setItem('token', token);
    },

    setResetToken(resetToken: number) {
      this.resetToken = resetToken;
    },
  },
});
