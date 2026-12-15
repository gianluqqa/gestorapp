/**
 * TÍTULO: API de clientes
 *
 * DESCRIPCIÓN:
 * Endpoint para crear clientes.
 */

import { createCliente } from "@/services/clientes/cliente.service";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import type { CreateClienteInput } from "@/types/clientes/cliente.types";

export async function POST(request: Request) {
  try {
    const usuario = await obtenerUsuarioAutenticado();
    if (!usuario) {
      return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const body = await request.json();
    const clienteData: CreateClienteInput = {
      ...body,
      usuarioId: usuario.id,
    };

    const cliente = await createCliente(clienteData);

    return Response.json({ id: cliente.id, success: true });
  } catch (error) {
    console.error("Error al crear cliente:", error);
    return Response.json({ error: "Error al crear cliente" }, { status: 500 });
  }
}
