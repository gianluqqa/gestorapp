/**
 * TÍTULO: Página de trámite completo
 *
 * DESCRIPCIÓN:
 * Página para crear un trámite completo en secuencia:
 * 1. Cliente
 * 2. Vehículo
 * 3. Trámite
 */

import { getTiposDocumento } from "@/services/documentos/tipoDocumento.service";
import TramiteCompletoWizard from "./tramite-completo-wizard";

export default async function NuevoTramiteCompletoPage() {
  const tiposDocumento = await getTiposDocumento();

  return (
    <main className="min-h-screen bg-black">
      <TramiteCompletoWizard tiposDocumento={tiposDocumento} />
    </main>
  );
}
