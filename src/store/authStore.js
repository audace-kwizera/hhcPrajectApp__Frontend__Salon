// "use client";

// import { create } from "zustand";

// const useAuthStore = create((set) => ({
//   user: null,
//   token: null,
//   isAuthenticated: false,

//   login: (data) =>
//     set({
//       user: data.user,
//       token: data.token,
//       isAuthenticated: true,
//     }),

//   logout: () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     set({
//       user: null,
//       token: null,
//       isAuthenticated: false,
//     });
//   },
// }));

// export default useAuthStore;



"use client";

import { create } from "zustand";

const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: ({ user, token }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    set({
      user,
      token,
      isAuthenticated: true,
    });
  },

hydrate: () => {
  if (typeof window === "undefined")
    return;

  try {
    const token =
      localStorage.getItem("token");

    const user =
      localStorage.getItem("user");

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

    localStorage.removeItem("token");

    localStorage.removeItem("user");
  }
},

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },
}));

export default useAuthStore;