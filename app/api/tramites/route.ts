/**
 * TÍTULO: API de trámites
 *
 * DESCRIPCIÓN:
 * Endpoint para crear trámites.
 */

import { createTramite } from "@/services/tramites/tramite.service";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import type { CreateTramiteInput } from "@/types/tramites/tramite.types";

export async function POST(request: Request) {
  try {
    const usuario = await obtenerUsuarioAutenticado();
    if (!usuario) {
      return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const body = await request.json();
    const tramiteData: CreateTramiteInput = {
      ...body,
      usuarioId: usuario.id,
    };

    const tramite = await createTramite(tramiteData);

    return Response.json({ id: tramite.id, success: true });
  } catch (error) {
    console.error("Error al crear trámite:", error);
    return Response.json({ error: "Error al crear trámite" }, { status: 500 });
  }
}
