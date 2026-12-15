import { getVehiculos } from "@/services/vehiculos/vehiculo.service";
import { getTiposDocumento } from "@/services/documentos/tipoDocumento.service";
import { NuevoTramiteForm } from "./nuevo-tramite-form";

export default async function NuevoTramitePage() {
  const [vehiculos, tiposDocumento] = await Promise.all([
    getVehiculos(),
    getTiposDocumento(),
  ]);

  return <NuevoTramiteForm vehiculos={vehiculos} tiposDocumento={tiposDocumento} />;
}
