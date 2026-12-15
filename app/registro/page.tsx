/**
 * TÍTULO: Página de registro
 *
 * DESCRIPCIÓN:
 * Página para registrar nuevos usuarios en el sistema.
 * Permite ingresar nombre, apellido, email y contraseña.
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegistroPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Error al registrar usuario");
        return;
      }

      router.push("/login");
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="max-w-md w-full space-y-6 p-6 bg-neutral-900 rounded-sm shadow-xl border border-neutral-800">
        <div className="flex flex-col items-center">
          <div className="mx-auto h-16 w-auto">
            <img
              src="/logo-gestoria-hardy.png"
              alt="GestorApp Logo"
              className="h-16 w-auto"
            />
          </div>
          <h2 className="mt-4 text-center text-2xl font-bold text-white">
            Crear cuenta
          </h2>
          <p className="mt-2 text-center text-sm text-neutral-400">
            Regístrate para comenzar a usar GestorApp
          </p>
        </div>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-900/40 border border-red-800 text-red-300 px-4 py-2 rounded-sm text-sm">
              {error}
            </div>
          )}
          <div className="space-y-3">
            <div>
              <label htmlFor="nombre" className="block text-xs font-medium text-neutral-300">
                Nombre
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="mt-1 block w-full px-3 py-1.5 border border-neutral-700 rounded-sm bg-neutral-800 text-white focus:outline-none focus:ring-yellow-200 focus:border-yellow-200 transition-colors duration-200 text-sm"
              />
            </div>
            <div>
              <label htmlFor="apellido" className="block text-xs font-medium text-neutral-300">
                Apellido
              </label>
              <input
                id="apellido"
                name="apellido"
                type="text"
                required
                value={formData.apellido}
                onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                className="mt-1 block w-full px-3 py-1.5 border border-neutral-700 rounded-sm bg-neutral-800 text-white focus:outline-none focus:ring-yellow-200 focus:border-yellow-200 transition-colors duration-200 text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-neutral-300">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1 block w-full px-3 py-1.5 border border-neutral-700 rounded-sm bg-neutral-800 text-white focus:outline-none focus:ring-yellow-200 focus:border-yellow-200 transition-colors duration-200 text-sm"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-neutral-300">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="mt-1 block w-full px-3 py-1.5 border border-neutral-700 rounded-sm bg-neutral-800 text-white focus:outline-none focus:ring-yellow-200 focus:border-yellow-200 transition-colors duration-200 text-sm"
              />
            </div>
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-1.5 px-4 border border-transparent text-sm font-semibold rounded-sm text-black bg-yellow-100 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-200 focus:ring-offset-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? "Registrando..." : "Registrarse"}
            </button>
          </div>
          <div className="text-center">
            <p className="text-sm text-neutral-400">
              ¿Ya tienes cuenta?{" "}
              <a href="/login" className="font-medium text-yellow-200 hover:text-yellow-100 transition-colors duration-200">
              Inicia sesión
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
