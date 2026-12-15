import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTramiteById } from "@/services/tramites/tramite.service";
import { Button } from "@/components/ui/button";
import { DeleteTramiteButton } from "@/components/shared/delete-tramite-button";
import { DocumentacionTramiteSection } from "@/components/shared/documentacion-tramite-section";
import { formatDate } from "@/lib/utils";
import { tipoTramiteLabels, estadoTramiteLabels } from "@/types/tramites/tramite.types";

interface VerTramitePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function VerTramitePage({ params }: VerTramitePageProps) {
  const { id } = await params;
  const tramite = await getTramiteById(id);

  if (!tramite) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {tipoTramiteLabels[tramite.tipo] || tramite.tipo}
          </h1>
          <p className="text-sm text-gray-500">Detalles e información completa del trámite.</p>
        </div>
        <Link href="/tramites">
          <Button variant="outline">Volver al listado</Button>
        </Link>
      </div>

      <div className="border rounded-lg p-6 border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950 flex flex-col gap-6">
        {/* Datos del Trámite */}
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
            Información del Trámite
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-500 font-medium block">Tipo de Trámite</span>
              <span className="font-medium">{tipoTramiteLabels[tramite.tipo] || tramite.tipo}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Estado</span>
              <span>{estadoTramiteLabels[tramite.estado] || tramite.estado}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Fecha de Inicio</span>
              <span>{formatDate(tramite.fechaInicio)}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Fecha de Finalización</span>
              <span className={tramite.fechaFinalizacion ? "" : "text-gray-400 italic"}>
                {tramite.fechaFinalizacion ? formatDate(tramite.fechaFinalizacion) : "No finalizado"}
              </span>
            </div>

            <div className="md:col-span-2">
              <span className="text-xs text-gray-500 font-medium block">Observaciones</span>
              <span className={tramite.observaciones ? "" : "text-gray-400 italic"}>
                {tramite.observaciones || "Sin observaciones"}
              </span>
            </div>
          </div>
        </div>

        {/* Datos del Vehículo */}
        <div className="flex flex-col gap-3 pt-2">
          <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
            Vehículo Asociado
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-500 font-medium block">Dominio / Patente</span>
              <Link
                href={`/vehiculos/${tramite.vehiculo.id}`}
                className="font-mono font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                {tramite.vehiculo.dominio}
              </Link>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Marca y Modelo</span>
              <span>{tramite.vehiculo.marca} {tramite.vehiculo.modelo}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Año</span>
              <span>{tramite.vehiculo.anio}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Tipo</span>
              <span>{tramite.vehiculo.tipo}</span>
            </div>
          </div>
        </div>


        {/* Datos del Cliente */}
        <div className="flex flex-col gap-3 pt-2">
          <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
            Cliente Titular
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-500 font-medium block">Nombre y Apellido</span>
              <Link
                href={`/clientes/${tramite.vehiculo.cliente.id}`}
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {tramite.vehiculo.cliente.nombre} {tramite.vehiculo.cliente.apellido}
              </Link>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Documento</span>
              <span>{tramite.vehiculo.cliente.tipoDocumento} {tramite.vehiculo.cliente.numeroDocumento}</span>
            </div>
          </div>
        </div>

        {/* Documentación */}
        <div className="flex flex-col gap-3 pt-2">
          <Suspense
            fallback={
              <p className="text-sm text-gray-400">Cargando documentación...</p>
            }
          >
            <DocumentacionTramiteSection tramiteId={tramite.id} />
          </Suspense>
        </div>

        {/* Presupuesto */}
        <div className="flex flex-col gap-3 pt-2">
          <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
            PRESUPUESTO
          </h2>

          <div className="flex flex-col gap-2 max-w-sm">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 font-medium">Aranceles DNRPA</span>
              <span>
                {new Intl.NumberFormat("es-AR", {
                  style: "currency",
                  currency: "ARS",
                }).format(Number(tramite.arancelesDnrpa))}
              </span>
            </div>
            
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 font-medium">Honorarios</span>
              <span>
                {new Intl.NumberFormat("es-AR", {
                  style: "currency",
                  currency: "ARS",
                }).format(Number(tramite.honorarios))}
              </span>
            </div>

            <div className="flex justify-between items-center text-base font-bold border-t pt-2 mt-1 border-gray-200 dark:border-gray-800">
              <span>Total</span>
              <span>
                {new Intl.NumberFormat("es-AR", {
                  style: "currency",
                  currency: "ARS",
                }).format(Number(tramite.arancelesDnrpa) + Number(tramite.honorarios))}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
          <Link href={`/tramites/${tramite.id}/editar`}>
            <Button variant="primary">Editar Trámite</Button>
          </Link>
          <DeleteTramiteButton
            id={tramite.id}
            tipo={tramite.tipo}
            dominio={tramite.vehiculo.dominio}
          />
        </div>
      </div>
    </main>
  );
}
