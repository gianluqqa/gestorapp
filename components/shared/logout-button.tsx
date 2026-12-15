/**
 * TÍTULO: Botón de cierre de sesión
 *
 * DESCRIPCIÓN:
 * Componente de cliente para cerrar sesión usando el cliente de Better Auth.
 */

"use client";

import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
});

export default function LogoutButton({ onClick }: { onClick?: () => void }) {
  const handleLogout = async () => {
    console.log("[LOGOUT] Attempting to log out...");

    try {
      await authClient.signOut();
      console.log("[LOGOUT] Logout successful, redirecting to /login");
      if (onClick) onClick();
      window.location.href = "/login";
    } catch (error) {
      console.error("[LOGOUT] Error during logout:", error);
      window.location.href = "/login";
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="text-sm font-medium text-red-400 hover:text-red-300 w-full text-left px-4 py-2 hover:bg-slate-700 transition-colors duration-150"
    >
      Cerrar sesión
    </button>
  );
}
