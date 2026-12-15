/**
 * TÍTULO: Helper de sesión
 *
 * DESCRIPCIÓN:
 * Función centralizada para obtener el usuario autenticado desde el servidor.
 * Debe usarse en todos los services y server actions que requieran autenticación.
 */

import { auth } from "./auth";
import { cookies } from "next/headers";

export async function obtenerUsuarioAutenticado() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("better-auth.session_token");

  if (!sessionToken) {
    return null;
  }

  const session = await auth.api.getSession({
    headers: {
      cookie: `better-auth.session_token=${sessionToken.value}`,
    },
  });

  if (!session) {
    return null;
  }

  return session.user;
}

