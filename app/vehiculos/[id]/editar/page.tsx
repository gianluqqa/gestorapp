import { notFound } from "next/navigation";
import { getVehiculoById } from "@/services/vehiculos/vehiculo.service";
import { getClientes } from "@/services/clientes/cliente.service";
import { EditarVehiculoForm } from "./editar-vehiculo-form";

interface EditarVehiculoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarVehiculoPage({ params }: EditarVehiculoPageProps) {
  const { id } = await params;
  const [vehiculo, clientes] = await Promise.all([
    getVehiculoById(id),
    getClientes(),
  ]);

  if (!vehiculo) {
    notFound();
  }

  return <EditarVehiculoForm vehiculo={vehiculo} clientes={clientes} />;
}
