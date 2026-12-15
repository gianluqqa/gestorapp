/**
 * Utilidades técnicas compartidas para la aplicación.
 */

export function formatDate(date: Date | string | number): string {
  const d = new Date(date);
  return d.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
