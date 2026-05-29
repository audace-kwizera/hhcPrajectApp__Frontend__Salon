// "use client";

// import useAuthStore from "../../store/authStore";
// import ProtectedRoute from "../../components/guards/ProtectedRoute";

// export default function DashboardPage() {
//   const user = useAuthStore((state) => state.user);

//   return (
//     <ProtectedRoute>
//       <div style={{ padding: 40 }}>
//         <h1>Salon Dashboard</h1>

//         <p>Bienvenue {user?.firstName}</p>

//         <p>
//           HHC salon management system
//         </p>
//       </div>
//     </ProtectedRoute>
//   );
// }

"use client";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div>
        <h1
          style={{
            fontSize: 32,
            fontWeight: "bold",
            marginBottom: 20,
          }}
        >
          Salon Dashboard
        </h1>

        <p>
          HHC salon management system
        </p>
      </div>
    </DashboardLayout>
  );
}