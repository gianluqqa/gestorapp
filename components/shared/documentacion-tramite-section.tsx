/**
 * TÍTULO: Sección de documentación del trámite
 *
 * DESCRIPCIÓN:
 * Muestra la lista simple de documentos asociados al trámite.
 * Solo muestra el nombre de los documentos seleccionados al crear el trámite.
 *
 * Es un Server Component: obtiene los datos directamente desde la base de datos.
 */

import { getDocumentosByTramiteId } from "@/services/documentos/tramiteDocumento.service";

interface DocumentacionTramiteSectionProps {
  tramiteId: string;
}

export async function DocumentacionTramiteSection({ tramiteId }: DocumentacionTramiteSectionProps) {
  const documentos = await getDocumentosByTramiteId(tramiteId);

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
        Documentación
      </h2>

      {/* Lista simple de documentos */}
      {documentos.length === 0 ? (
        <p className="text-sm text-gray-500 italic py-2">
          Este trámite no tiene documentos asociados aún.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {documentos.map((documento) => (
            <li
              key={documento.id}
              className="text-sm text-gray-700 dark:text-gray-300 px-3 py-2 rounded-md bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-gray-800"
            >
              {documento.tipoDocumento.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
