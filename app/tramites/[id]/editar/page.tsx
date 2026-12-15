import { notFound } from "next/navigation";
import { getTramiteById } from "@/services/tramites/tramite.service";
import { getVehiculos } from "@/services/vehiculos/vehiculo.service";
import { EditarTramiteForm } from "./editar-tramite-form";

interface EditarTramitePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarTramitePage({ params }: EditarTramitePageProps) {
  const { id } = await params;
  const tramite = await getTramiteById(id);
  const vehiculos = await getVehiculos();

  if (!tramite) {
    notFound();
  }

  const serializedTramite = {
    ...tramite,
    arancelesDnrpa: Number(tramite.arancelesDnrpa),
    honorarios: Number(tramite.honorarios),
  };

  return <EditarTramiteForm tramite={serializedTramite as any} vehiculos={vehiculos} />;
}
