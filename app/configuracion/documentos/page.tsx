import Link from "next/link";
import { getTiposDocumento } from "@/services/documentos/tipoDocumento.service";
import { Button } from "@/components/ui/button";
import { DeleteTipoDocumentoButton } from "@/components/shared/delete-tipo-documento-button";
import { formatDate } from "@/lib/utils";

export default async function DocumentosPage() {
  const tiposDocumento = await getTiposDocumento();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">

        {/* Header de sección */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-black">Catálogo de Documentos</h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              Gestión de tipos de documentos disponibles en el sistema.
            </p>
          </div>
          <Link href="/configuracion/documentos/nuevo">
            <Button variant="primary">+ Nuevo Tipo de Documento</Button>
          </Link>
        </div>

        {/* Tabla */}
        <div className="border border-neutral-200 rounded-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-black border-b border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Nombre</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Descripción</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Fecha de creación</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {tiposDocumento.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-neutral-400 text-sm">
                    No hay tipos de documento registrados aún.
                  </td>
                </tr>
              ) : (
                tiposDocumento.map((tipo) => (
                  <tr key={tipo.id} className="hover:bg-neutral-50 transition-colors duration-100">
                    <td className="px-4 py-3 font-medium text-black">{tipo.nombre}</td>
                    <td className="px-4 py-3 text-neutral-600">
                      {tipo.descripcion || "-"}
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{formatDate(tipo.createdAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {/* Ver → amarillo pastel */}
                        <Link
                          href={`/configuracion/documentos/${tipo.id}`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-yellow-100 text-black hover:bg-yellow-200 transition-colors duration-150"
                        >
                          Ver
                        </Link>
                        {/* Editar → negro */}
                        <Link
                          href={`/configuracion/documentos/${tipo.id}/editar`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-black text-white hover:bg-neutral-800 transition-colors duration-150"
                        >
                          Editar
                        </Link>
                        {/* Eliminar → rojo */}
                        <DeleteTipoDocumentoButton id={tipo.id} nombre={tipo.nombre} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
