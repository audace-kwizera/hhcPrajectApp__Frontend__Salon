"use client";

import { useEffect, useState } from "react";
import useAuthStore from "@/store/authStore";

export default function AppProvider({
  children,
}) {
  const hydrate = useAuthStore(
    (state) => state.hydrate
  );

  const [mounted, setMounted] =
    useState(false);

  useEffect(() => {
    hydrate();
    setMounted(true);
  }, [hydrate]);

  if (!mounted) {
    return null;
  }

  return children;
}