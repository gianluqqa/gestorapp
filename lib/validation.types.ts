/**
 * TÍTULO: Tipos de validación compartidos
 *
 * DESCRIPCIÓN:
 * Define el tipo ValidationResult utilizado por todos los esquemas de validación
 * para mantener consistencia en toda la aplicación.
 */

export type ValidationResult<T> = {
  success: boolean;
  errors?: Record<string, string>;
  data?: T;
};
