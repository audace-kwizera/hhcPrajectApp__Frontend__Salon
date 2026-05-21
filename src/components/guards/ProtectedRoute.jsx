"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import useAuthStore from "../../store/authStore";

export default function ProtectedRoute({
  children,
}) {
  const router = useRouter();

  const {
    isAuthenticated,
    hydrate,
  } = useAuthStore();

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    hydrate();

    const token =
      localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [hydrate, router]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
}