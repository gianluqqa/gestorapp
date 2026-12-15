import { getClientes } from "@/services/clientes/cliente.service";
import { NuevoVehiculoForm } from "./nuevo-vehiculo-form";

export default async function NuevoVehiculoPage() {
  const clientes = await getClientes();

  return <NuevoVehiculoForm clientes={clientes} />;
}
