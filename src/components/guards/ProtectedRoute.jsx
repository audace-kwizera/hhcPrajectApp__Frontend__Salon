"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import useAuthStore from "../../store/authStore";

export default function ProtectedRoute({ children }) {
  const router = useRouter();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, [router]);

  if (!isAuthenticated) {
    return null;
  }

  return children;
}