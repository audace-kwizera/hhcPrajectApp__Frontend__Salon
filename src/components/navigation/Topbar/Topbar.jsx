"use client";

import useAuthStore from "../../../store/authStore";

export default function Topbar() {
  const user = useAuthStore(
    (state) => state.user
  );

  const logout = useAuthStore(
    (state) => state.logout
  );

  return (
    <header
      style={{
        height: 80,
        background: "white",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
      }}
    >
      <div>
        <h3
          style={{
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          Welcome back 👋
        </h3>

        <p>
          {user?.firstName} {user?.lastName}
        </p>
      </div>

      <button
        onClick={logout}
        style={{
          background: "#dc2626",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </header>
  );
}