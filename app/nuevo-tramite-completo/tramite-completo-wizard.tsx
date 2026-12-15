/**
 * TÍTULO: Wizard de trámite completo
 *
 * DESCRIPCIÓN:
 * Componente wizard que guía al usuario a través de la creación
 * secuencial de Cliente → Vehículo → Trámite con animaciones.
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { TipoDocumento } from "@/types/documentos/tipoDocumento.types";
import { tipoTramiteLabels, estadoTramiteLabels } from "@/types/tramites/tramite.types";

interface TramiteCompletoWizardProps {
  tiposDocumento: TipoDocumento[];
}

type Step = "cliente" | "vehiculo" | "tramite" | "completado";

export default function TramiteCompletoWizard({ tiposDocumento }: TramiteCompletoWizardProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("cliente");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Datos acumulados
  const [clienteId, setClienteId] = useState<string>("");
  const [vehiculoId, setVehiculoId] = useState<string>("");

  // Datos del cliente
  const [clienteData, setClienteData] = useState({
    nombre: "",
    apellido: "",
    tipoDocumento: "DNI",
    numeroDocumento: "",
    cuil: "",
    telefono: "",
    email: "",
    domicilio: "",
    localidad: "",
    provincia: "",
    notas: "",
  });

  // Datos del vehículo
  const [vehiculoData, setVehiculoData] = useState({
    dominio: "",
    marca: "",
    modelo: "",
    anio: new Date().getFullYear(),
    tipo: "Automóvil",
    numeroMotor: "",
    numeroChasis: "",
  });

  // Datos del trámite
  const [tramiteData, setTramiteData] = useState({
    tipo: "",
    estado: "PENDIENTE",
    observaciones: "",
    arancelesDnrpa: "",
    honorarios: "",
  });
  const [documentosSeleccionados, setDocumentosSeleccionados] = useState<string[]>([]);

  const steps = [
    { id: "cliente" as Step, label: "Cliente", number: 1 },
    { id: "vehiculo" as Step, label: "Vehículo", number: 2 },
    { id: "tramite" as Step, label: "Trámite", number: 3 },
  ];

  const handleClienteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clienteData),
      });

      const result = await response.json();

      if (response.ok && result.id) {
        setClienteId(result.id);
        setCurrentStep("vehiculo");
      } else {
        setError(result.message || "Error al crear cliente");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  const handleVehiculoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/vehiculos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...vehiculoData, clienteId }),
      });

      const result = await response.json();

      if (response.ok && result.id) {
        setVehiculoId(result.id);
        setCurrentStep("tramite");
      } else {
        setError(result.message || "Error al crear vehículo");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  const handleTramiteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/tramites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...tramiteData,
          vehiculoId,
          arancelesDnrpa: parseFloat(tramiteData.arancelesDnrpa) || 0,
          honorarios: parseFloat(tramiteData.honorarios) || 0,
          documentos: documentosSeleccionados,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setCurrentStep("completado");
      } else {
        setError(result.message || "Error al crear trámite");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  const handleAgregarDocumento = (tipoDocumentoId: string) => {
    if (!documentosSeleccionados.includes(tipoDocumentoId)) {
      setDocumentosSeleccionados([...documentosSeleccionados, tipoDocumentoId]);
    }
  };

  const handleEliminarDocumento = (tipoDocumentoId: string) => {
    setDocumentosSeleccionados(documentosSeleccionados.filter((id) => id !== tipoDocumentoId));
  };

  if (currentStep === "completado") {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-6 text-center">
          <div className="w-12 h-12 bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">
            ¡Trámite creado exitosamente!
          </h2>
          <p className="text-neutral-400 mb-4 text-sm">
            El cliente, vehículo y trámite han sido registrados correctamente.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.push("/tramites")}
              className="px-4 py-1.5 bg-yellow-100 text-black rounded-sm hover:bg-yellow-200 transition-colors text-sm"
            >
              Ver Trámites
            </button>
            <button
              onClick={() => router.push("/nuevo-tramite-completo")}
              className="px-4 py-1.5 border border-neutral-700 rounded-sm hover:bg-neutral-800 transition-colors text-sm text-white"
            >
              Crear Otro Trámite
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">
          Nuevo Trámite Completo
        </h1>
        <p className="text-neutral-400 text-sm">
          Completa los pasos en secuencia para registrar un cliente, su vehículo y el trámite.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-6">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                  currentStep === step.id
                    ? "bg-yellow-100 text-black"
                    : steps.findIndex((s) => s.id === currentStep) > index
                    ? "bg-green-900/40 text-green-300"
                    : "bg-neutral-800 text-neutral-400"
                }`}
              >
                {steps.findIndex((s) => s.id === currentStep) > index ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`text-xs mt-1 ${
                  currentStep === step.id
                    ? "text-yellow-200 font-medium"
                    : "text-neutral-500"
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-3 ${
                  steps.findIndex((s) => s.id === currentStep) > index
                    ? "bg-green-900/40"
                    : "bg-neutral-800"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-900/40 border border-red-800 text-red-300 rounded-sm text-sm">
          {error}
        </div>
      )}

      {/* Form Content */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-sm p-6">
        {currentStep === "cliente" && (
          <form onSubmit={handleClienteSubmit} className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-3">
              Paso 1: Datos del Cliente
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Nombre *</label>
                <input
                  type="text"
                  required
                  value={clienteData.nombre}
                  onChange={(e) => setClienteData({ ...clienteData, nombre: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Apellido *</label>
                <input
                  type="text"
                  required
                  value={clienteData.apellido}
                  onChange={(e) => setClienteData({ ...clienteData, apellido: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Tipo de Documento *</label>
                <select
                  required
                  value={clienteData.tipoDocumento}
                  onChange={(e) => setClienteData({ ...clienteData, tipoDocumento: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                >
                  <option value="DNI">DNI</option>
                  <option value="CUIT">CUIT</option>
                  <option value="CUIL">CUIL</option>
                  <option value="PASAPORTE">Pasaporte</option>
                  <option value="LC">LC</option>
                  <option value="LE">LE</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Número de Documento *</label>
                <input
                  type="text"
                  required
                  value={clienteData.numeroDocumento}
                  onChange={(e) => setClienteData({ ...clienteData, numeroDocumento: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">CUIL</label>
                <input
                  type="text"
                  value={clienteData.cuil}
                  onChange={(e) => setClienteData({ ...clienteData, cuil: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="20-12345678-9"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Teléfono</label>
                <input
                  type="text"
                  value={clienteData.telefono}
                  onChange={(e) => setClienteData({ ...clienteData, telefono: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Email</label>
                <input
                  type="email"
                  value={clienteData.email}
                  onChange={(e) => setClienteData({ ...clienteData, email: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Domicilio</label>
                <input
                  type="text"
                  value={clienteData.domicilio}
                  onChange={(e) => setClienteData({ ...clienteData, domicilio: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Localidad</label>
                <input
                  type="text"
                  value={clienteData.localidad}
                  onChange={(e) => setClienteData({ ...clienteData, localidad: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Provincia</label>
                <input
                  type="text"
                  value={clienteData.provincia}
                  onChange={(e) => setClienteData({ ...clienteData, provincia: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-neutral-300">Notas</label>
              <textarea
                value={clienteData.notas}
                onChange={(e) => setClienteData({ ...clienteData, notas: e.target.value })}
                rows={3}
                className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm resize-none"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-1.5 bg-yellow-100 text-black rounded-sm hover:bg-yellow-200 transition-colors text-sm"
              >
                {loading ? "Guardando..." : "Siguiente →"}
              </button>
            </div>
          </form>
        )}

        {currentStep === "vehiculo" && (
          <form onSubmit={handleVehiculoSubmit} className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-3">
              Paso 2: Datos del Vehículo
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Dominio / Patente *</label>
                <input
                  type="text"
                  required
                  value={vehiculoData.dominio}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, dominio: e.target.value.toUpperCase() })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm uppercase font-mono"
                  placeholder="AB123CD"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Marca *</label>
                <input
                  type="text"
                  required
                  value={vehiculoData.marca}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, marca: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Fiat"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Modelo *</label>
                <input
                  type="text"
                  required
                  value={vehiculoData.modelo}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, modelo: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Cronos"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Año *</label>
                <input
                  type="number"
                  required
                  min={1900}
                  max={new Date().getFullYear() + 1}
                  value={vehiculoData.anio}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, anio: parseInt(e.target.value) })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
              </div>

              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="text-xs font-medium text-neutral-300">Tipo de Vehículo *</label>
                <select
                  required
                  value={vehiculoData.tipo}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, tipo: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                >
                  <option value="Automóvil">Automóvil</option>
                  <option value="Camioneta">Camioneta</option>
                  <option value="Motocicleta">Motocicleta</option>
                  <option value="Camión">Camión</option>
                  <option value="Acoplado">Acoplado / Semirremolque</option>
                  <option value="Utilitario">Utilitario</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Número de Motor</label>
                <input
                  type="text"
                  value={vehiculoData.numeroMotor}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, numeroMotor: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm font-mono"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Número de Chasis / VIN</label>
                <input
                  type="text"
                  value={vehiculoData.numeroChasis}
                  onChange={(e) => setVehiculoData({ ...vehiculoData, numeroChasis: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm font-mono"
                />
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep("cliente")}
                className="px-4 py-1.5 border border-neutral-700 rounded-sm hover:bg-neutral-800 transition-colors text-sm text-white"
              >
                ← Anterior
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-1.5 bg-yellow-100 text-black rounded-sm hover:bg-yellow-200 transition-colors text-sm"
              >
                {loading ? "Guardando..." : "Siguiente →"}
              </button>
            </div>
          </form>
        )}

        {currentStep === "tramite" && (
          <form onSubmit={handleTramiteSubmit} className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-3">
              Paso 3: Datos del Trámite
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Tipo de Trámite *</label>
                <select
                  required
                  value={tramiteData.tipo}
                  onChange={(e) => setTramiteData({ ...tramiteData, tipo: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                >
                  <option value="">-- Selecciona el tipo de trámite --</option>
                  {Object.entries(tipoTramiteLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Estado *</label>
                <select
                  required
                  value={tramiteData.estado}
                  onChange={(e) => setTramiteData({ ...tramiteData, estado: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                >
                  {Object.entries(estadoTramiteLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Aranceles DNRPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tramiteData.arancelesDnrpa}
                  onChange={(e) => setTramiteData({ ...tramiteData, arancelesDnrpa: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="0.00"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Honorarios</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tramiteData.honorarios}
                  onChange={(e) => setTramiteData({ ...tramiteData, honorarios: e.target.value })}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-neutral-300">Observaciones</label>
              <textarea
                value={tramiteData.observaciones}
                onChange={(e) => setTramiteData({ ...tramiteData, observaciones: e.target.value })}
                rows={4}
                className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm resize-none"
                placeholder="Ingresa cualquier observación relevante sobre el trámite..."
              />
            </div>

            {/* Documentación */}
            <div className="flex flex-col gap-3 border-t pt-3 border-neutral-700">
              <h3 className="text-sm font-semibold text-white">Documentación recibida</h3>
              <p className="text-xs text-neutral-400">
                Seleccioná los documentos que el cliente ya te entregó para este trámite.
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-neutral-300">Agregar documento</label>
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        handleAgregarDocumento(e.target.value);
                        e.target.value = "";
                      }
                    }}
                    disabled={tiposDocumento.length === 0}
                    className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  >
                    <option value="" disabled>-- Seleccionar documento --</option>
                    {tiposDocumento
                      .filter((tipo) => !documentosSeleccionados.includes(tipo.id))
                      .map((tipo) => (
                        <option key={tipo.id} value={tipo.id}>
                          {tipo.nombre}
                        </option>
                      ))}
                  </select>
                </div>

                {documentosSeleccionados.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-neutral-300">Documentos seleccionados:</label>
                    <div className="flex flex-col gap-2">
                      {documentosSeleccionados.map((tipoDocumentoId) => {
                        const tipo = tiposDocumento.find((t) => t.id === tipoDocumentoId);
                        if (!tipo) return null;
                        return (
                          <div
                            key={tipoDocumentoId}
                            className="flex items-center justify-between px-3 py-1.5 rounded-sm bg-neutral-800 border border-neutral-700"
                          >
                            <span className="text-sm text-white">{tipo.nombre}</span>
                            <button
                              type="button"
                              onClick={() => handleEliminarDocumento(tipoDocumentoId)}
                              className="text-xs text-red-400 hover:text-red-300"
                            >
                              Eliminar
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {documentosSeleccionados.length === 0 && (
                  <p className="text-xs text-neutral-500 italic">No hay documentos seleccionados.</p>
                )}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep("vehiculo")}
                className="px-4 py-1.5 border border-neutral-700 rounded-sm hover:bg-neutral-800 transition-colors text-sm text-white"
              >
                ← Anterior
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-1.5 bg-yellow-100 text-black rounded-sm hover:bg-yellow-200 transition-colors text-sm"
              >
                {loading ? "Guardando..." : "Finalizar Trámite"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
