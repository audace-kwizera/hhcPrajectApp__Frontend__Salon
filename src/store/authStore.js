"use client";

import { create } from "zustand";

const STORAGE_KEYS = {
  TOKEN: "hhc_salon_token",
  USER: "hhc_salon_user",
};

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  login: ({ user, token }) => {
    localStorage.setItem(
      STORAGE_KEYS.TOKEN,
      token
    );

    localStorage.setItem(
      STORAGE_KEYS.USER,
      JSON.stringify(user)
    );

    set({
      user,
      token,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  hydrate: () => {
    if (typeof window === "undefined")
      return;

    try {
      const token = localStorage.getItem(
        STORAGE_KEYS.TOKEN
      );

      const user = localStorage.getItem(
        STORAGE_KEYS.USER
      );

      if (token && user) {
        set({
          token,
          user: JSON.parse(user),
          isAuthenticated: true,
        });
      }
    } catch (error) {
      console.error(
        "Hydration error",
        error
      );

      localStorage.removeItem(
        STORAGE_KEYS.TOKEN
      );

      localStorage.removeItem(
        STORAGE_KEYS.USER
      );
    }

    set({
      isLoading: false,
    });
  },

  logout: () => {
    localStorage.removeItem(
      STORAGE_KEYS.TOKEN
    );

    localStorage.removeItem(
      STORAGE_KEYS.USER
    );

    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
}));

export default useAuthStore;