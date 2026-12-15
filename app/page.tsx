/**
 * TÍTULO: Página de inicio
 *
 * DESCRIPCIÓN:
 * Página principal de la aplicación.
 * Redirige a login si no está autenticado o a clientes si lo está.
 */

import { redirect } from "next/navigation";
import { obtenerUsuarioAutenticado } from "@/lib/session";

export default async function Home() {
  const usuario = await obtenerUsuarioAutenticado();

  if (usuario) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}

