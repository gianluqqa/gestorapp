/**
 * TÍTULO: Header de navegación
 *
 * DESCRIPCIÓN:
 * Barra de navegación principal minimalista y profesional.
 * Paleta: negro / blanco / amarillo. Redondeo mínimo (rounded-sm).
 */

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { createAuthClient } from "better-auth/react";
import { ChevronDown, Plus, User } from "lucide-react";
import LogoutButton from "./logout-button";

const authClient = createAuthClient();

const NAV_LINKS = [
  { href: "/clientes", label: "Clientes" },
  { href: "/vehiculos", label: "Vehículos" },
  { href: "/tramites", label: "Trámites" },
  { href: "/configuracion/documentos", label: "Documentos" },
];

export default function Header() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [usuario, setUsuario] = useState<{ name: string } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function getUser() {
      const session = await authClient.getSession();
      if (session.data) {
        setUsuario(session.data.user);
      }
    }
    getUser();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-black">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6" style={{ height: "60px" }}>

        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-sm overflow-hidden flex items-center justify-center border border-neutral-700 group-hover:border-yellow-200 transition-colors duration-200">
            <Image
              src="/logo-gestoria-hardy.png"
              alt="GestorApp Logo"
              width={36}
              height={36}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <span className="font-semibold text-sm tracking-wide text-white uppercase hidden sm:inline-block">
            Gestoría <span className="text-yellow-200">Hardy</span>
          </span>
        </Link>

        {/* Navigation / Actions */}
        {usuario ? (
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Nav links */}
            <nav className="flex items-center">
              <Link
                href="/nuevo-tramite-completo"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm bg-yellow-200 text-black hover:bg-yellow-100 transition-colors duration-150 mr-4"
                title="Nuevo trámite"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Nuevo Trámite</span>
              </Link>

              {NAV_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={[
                      "relative px-3.5 py-1 text-sm font-medium transition-colors duration-150",
                      "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full",
                      "after:origin-left after:transition-transform after:duration-200 after:bg-yellow-200",
                      isActive
                        ? "text-white after:scale-x-100"
                        : "text-neutral-400 hover:text-white after:scale-x-0 hover:after:scale-x-100",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* User Dropdown */}
            <div className="relative border-l border-neutral-800 pl-4" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 text-sm text-neutral-300 hover:text-white transition-colors duration-150 cursor-pointer"
              >
                <div className="w-7 h-7 rounded-sm bg-neutral-900 border border-neutral-700 text-yellow-200 flex items-center justify-center text-xs font-bold">
                  {usuario.name ? usuario.name.charAt(0).toUpperCase() : <User className="w-3.5 h-3.5" />}
                </div>
                <span className="font-medium max-w-[110px] truncate hidden sm:inline-block">
                  {usuario.name}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-neutral-950 border border-neutral-800 rounded-sm shadow-xl z-50 py-1 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-2 border-b border-neutral-800 mb-1">
                    <p className="text-[11px] text-neutral-500 uppercase tracking-wider">Cuenta</p>
                    <p className="text-sm font-semibold text-white truncate mt-0.5">{usuario.name}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="flex items-center px-3 py-2 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800/70 transition-colors duration-150"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/caja"
                    className="flex items-center justify-between px-3 py-2 text-sm text-yellow-200 hover:text-yellow-100 hover:bg-neutral-800/70 transition-colors duration-150"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <span>Caja</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">
                      Finanzas
                    </span>
                  </Link>
                  <div className="border-t border-neutral-800 mt-1 pt-1">
                    <LogoutButton onClick={() => setDropdownOpen(false)} />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <nav className="flex items-center gap-5">
            <Link
              href="/login"
              className={[
                "relative pb-0.5 text-sm font-medium transition-colors duration-150",
                "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full",
                "after:origin-left after:transition-transform after:duration-200 after:bg-yellow-200",
                pathname === "/login"
                  ? "text-white after:scale-x-100"
                  : "text-neutral-400 hover:text-white after:scale-x-0 hover:after:scale-x-100",
              ].join(" ")}
            >
              Iniciar sesión
            </Link>
            <Link
              href="/registro"
              className="px-3 py-1.5 text-sm font-semibold rounded-sm bg-yellow-200 text-black hover:bg-yellow-100 transition-colors duration-150"
            >
              Registrarse
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
