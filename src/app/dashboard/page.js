"use client";

import useAuthStore from "../../store/authStore";
import ProtectedRoute from "../../components/guards/ProtectedRoute";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <ProtectedRoute>
      <div style={{ padding: 40 }}>
        <h1>Salon Dashboard</h1>

        <p>Bienvenue {user?.firstName}</p>
      </div>
    </ProtectedRoute>
  );
}