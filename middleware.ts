/**
 * TÍTULO: Middleware de autenticación
 *
 * DESCRIPCIÓN:
 * Protege las rutas que requieren autenticación.
 * Redirige a /login si el usuario no está autenticado.
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const rutasPublicas = ["/login", "/registro", "/api/auth"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Permitir rutas públicas
  if (rutasPublicas.some((ruta) => pathname.startsWith(ruta))) {
    return NextResponse.next();
  }

  // Verificar si hay sesión
  const sessionToken = request.cookies.get("better-auth.session_token");

  if (!sessionToken) {
    // Redirigir a login si no hay sesión
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Excluir rutas del middleware:
     * - _next/static (archivos estáticos de Next.js)
     * - _next/image (optimización de imágenes)
     * - favicon.ico (favicon)
     * - Archivos estáticos por extensión (.png, .jpg, .jpeg, .svg, .webp, .ico)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
