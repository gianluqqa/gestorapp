import Link from "next/link";
import { notFound } from "next/navigation";
import { getTipoDocumentoById } from "@/services/documentos/tipoDocumento.service";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

interface VerTipoDocumentoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function VerTipoDocumentoPage({ params }: VerTipoDocumentoPageProps) {
  const { id } = await params;
  const tipoDocumento = await getTipoDocumentoById(id);

  if (!tipoDocumento) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{tipoDocumento.nombre}</h1>
          <p className="text-sm text-gray-500">Detalles del tipo de documento.</p>
        </div>
        <Link href="/configuracion/documentos">
          <Button variant="outline">Volver al listado</Button>
        </Link>
      </div>

      <div className="border rounded-lg p-6 border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs text-gray-500 font-medium block">Nombre</span>
            <span className="font-semibold">{tipoDocumento.nombre}</span>
          </div>

          <div className="md:col-span-2">
            <span className="text-xs text-gray-500 font-medium block">Descripción</span>
            <span className={tipoDocumento.descripcion ? "" : "text-gray-400 italic"}>
              {tipoDocumento.descripcion || "Sin descripción"}
            </span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Fecha de creación</span>
            <span>{formatDate(tipoDocumento.createdAt)}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Última actualización</span>
            <span>{formatDate(tipoDocumento.updatedAt)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
          <Link href={`/configuracion/documentos/${tipoDocumento.id}/editar`}>
            <Button variant="primary">Editar Tipo de Documento</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
