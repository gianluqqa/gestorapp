/**
 * TÍTULO: Ruta API de Better Auth
 *
 * DESCRIPCIÓN:
 * Endpoint principal de Better Auth para manejar todas las operaciones
 * de autenticación (login, logout, sesión, etc.).
 */

import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
