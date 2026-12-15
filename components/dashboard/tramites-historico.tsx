"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { tipoTramiteLabels } from "@/types/tramites/tramite.types";

interface TramiteBasico {
  id: string;
  tipo: string;
  estado: string;
  createdAt: string;
  vehiculo: {
    dominio: string;
    cliente: {
      nombre: string;
      apellido: string;
    }
  }
}

interface TramitesHistoricoProps {
  tramites: TramiteBasico[];
}

export function TramitesHistorico({ tramites }: TramitesHistoricoProps) {
  const [expandedMonths, setExpandedMonths] = useState<Record<string, boolean>>({});

  // Group tramites by month-year
  const groupedTramites = tramites.reduce((acc, tramite) => {
    const date = new Date(tramite.createdAt);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    const monthName = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(date);
    
    if (!acc[monthKey]) {
      acc[monthKey] = {
        name: monthName.charAt(0).toUpperCase() + monthName.slice(1),
        tramites: []
      };
    }
    
    acc[monthKey].tramites.push(tramite);
    return acc;
  }, {} as Record<string, { name: string, tramites: TramiteBasico[] }>);

  // Sort months descending
  const sortedMonthKeys = Object.keys(groupedTramites).sort((a, b) => {
    const [yearA, monthA] = a.split('-').map(Number);
    const [yearB, monthB] = b.split('-').map(Number);
    if (yearA !== yearB) return yearB - yearA;
    return monthB - monthA;
  });

  const toggleMonth = (key: string) => {
    setExpandedMonths(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (tramites.length === 0) {
    return (
      <div className="p-6 text-center text-neutral-400 border border-dashed border-neutral-800 rounded-sm">
        No hay trámites registrados.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {sortedMonthKeys.map((key) => {
        const group = groupedTramites[key];
        const isExpanded = !!expandedMonths[key];
        
        return (
          <div key={key} className="border border-neutral-800 rounded-sm overflow-hidden bg-neutral-900">
            <button 
              onClick={() => toggleMonth(key)}
              className="w-full flex items-center justify-between p-4 hover:bg-neutral-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-lg text-white">{group.name}</h3>
                <span className="bg-neutral-800 text-neutral-400 text-xs py-1 px-2 rounded-full font-medium">
                  {group.tramites.length} {group.tramites.length === 1 ? 'trámite' : 'trámites'}
                </span>
              </div>
              {isExpanded ? (
                <ChevronUp className="h-5 w-5 text-neutral-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-neutral-400" />
              )}
            </button>
            
            {isExpanded && (
              <div className="border-t border-neutral-800 p-4">
                <div className="flex flex-col gap-3">
                  {group.tramites.map(tramite => (
                    <Link 
                      href={`/tramites/${tramite.id}`}
                      key={tramite.id}
                      className="flex items-center justify-between p-3 rounded-sm border border-neutral-800 hover:border-yellow-200 hover:shadow-sm transition-all group"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-white group-hover:text-yellow-200 transition-colors">
                          {tipoTramiteLabels[tramite.tipo] || tramite.tipo}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-neutral-400">
                          <span className="font-mono bg-neutral-800 px-1.5 py-0.5 rounded text-neutral-300">
                            {tramite.vehiculo.dominio}
                          </span>
                          <span>•</span>
                          <span>{tramite.vehiculo.cliente.nombre} {tramite.vehiculo.cliente.apellido}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs text-neutral-400">
                          {formatDate(new Date(tramite.createdAt))}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          tramite.estado === 'FINALIZADO' ? 'bg-green-900/40 text-green-300' :
                          tramite.estado === 'CANCELADO' ? 'bg-red-900/40 text-red-300' :
                          tramite.estado === 'OBSERVADO' ? 'bg-yellow-900/40 text-yellow-300' :
                          'bg-neutral-800 text-neutral-300'
                        }`}>
                          {tramite.estado}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
