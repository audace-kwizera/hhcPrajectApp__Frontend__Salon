"use client";

import ProtectedRoute from "../../components/guards/ProtectedRoute";

import Sidebar from "../../components/navigation/Sidebar/Sidebar";
import Topbar from "../../components/navigation/Topbar/Topbar";

export default function DashboardLayout({
  children,
}) {
  return (
    <ProtectedRoute>
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background: "#f3f4f6",
        }}
      >
        <Sidebar />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Topbar />

          <main
            style={{
              padding: 24,
            }}
          >
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}