"use client";

import { useEffect } from "react";

import useAuthStore from "@/store/authStore";

export default function AppProvider({
  children,
}) {
  const hydrate =
    useAuthStore(
      (state) => state.hydrate
    );

  const isLoading =
    useAuthStore(
      (state) => state.isLoading
    );

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (isLoading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Chargement…
      </div>
    );
  }

  return children;
}