"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { sidebarLinks } from "./../sidebarLinks";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 260,
        background: "#111827",
        color: "white",
        padding: 24,
        minHeight: "100vh",
      }}
    >
      <h2
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 40,
        }}
      >
        HHC Salon
      </h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {sidebarLinks.map((link) => {
          const active =
            pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: "12px 16px",
                borderRadius: 10,
                textDecoration: "none",
                color: "white",
                background: active
                  ? "#7c3aed"
                  : "transparent",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}