/**
 * TÍTULO: Página de edición de tipo de documento
 *
 * DESCRIPCIÓN:
 * Página que renderiza el formulario para editar un tipo de documento existente.
 * Obtiene los datos actuales del tipo de documento desde la base de datos.
 */

import { notFound } from "next/navigation";
import { getTipoDocumentoById } from "@/services/documentos/tipoDocumento.service";
import { EditarTipoDocumentoForm } from "./editar-tipo-documento-form";

interface EditarTipoDocumentoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarTipoDocumentoPage({ params }: EditarTipoDocumentoPageProps) {
  const { id } = await params;
  const tipoDocumento = await getTipoDocumentoById(id);

  if (!tipoDocumento) {
    notFound();
  }

  return <EditarTipoDocumentoForm tipoDocumento={tipoDocumento} />;
}
