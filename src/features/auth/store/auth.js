import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoggedIn: false,
      redirectAfterLogin: null,
      postLoginCallback: null,

      login: (userData, token) =>
        set({
          user: userData,
          token,
          isLoggedIn: true,
        }),

      setRedirectAfterLogin: (path) =>
        set({ redirectAfterLogin: path }),

      clearRedirectAfterLogin: () =>
        set({ redirectAfterLogin: null }),

      logout: () =>
        set({
          user: null,
          token: null,
          isLoggedIn: false,
          redirectAfterLogin: null,
          postLoginCallback: null,
        }),

      setPostLoginCallback: (callback) =>
        set({ postLoginCallback: callback }),

      executePostLoginCallback: () => {
        const cb = get().postLoginCallback;
        if (cb) {
          cb();
          set({ postLoginCallback: null });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
