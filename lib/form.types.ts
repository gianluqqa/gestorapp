/**
 * TÍTULO: Tipos de formulario compartidos
 *
 * DESCRIPCIÓN:
 * Define el tipo FormState utilizado por las Server Actions para manejar
 * el estado de los formularios de forma consistente.
 */

export type FormState = {
  success?: boolean;
  errors?: Record<string, string>;
  message?: string;
};
