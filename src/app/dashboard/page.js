"use client";

import useAuthStore from "../../store/authStore";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div style={{ padding: 40 }}>
      <h1>Salon Dashboard</h1>

      <p>Bienvenue {user?.firstName}</p>
    </div>
  );
}