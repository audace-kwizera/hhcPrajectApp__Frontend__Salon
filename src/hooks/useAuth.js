"use client";

import { useEffect } from "react";
import useAuthStore from "../store/authStore";

const useAuth = () => {
  const { login, logout, token, user, isAuthenticated } =
    useAuthStore();

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      login({
        token: storedToken,
        user: JSON.parse(storedUser),
      });
    }
  }, [login]);

  return {
    token,
    user,
    isAuthenticated,
    logout,
  };
};

export default useAuth;