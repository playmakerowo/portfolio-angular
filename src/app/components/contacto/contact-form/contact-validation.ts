/**
 * Validación pura del formulario de contacto (sin estado ni dependencias de Angular).
 * La validación definitiva la hace el servidor de Web3Forms; esto solo guía al usuario.
 */

/** Longitud máxima del mensaje (también como maxlength/contador en la plantilla). */
export const MESSAGE_MAX = 2000;
/** Validación básica de correo (el servidor hace la definitiva). */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Campos validados del formulario. */
export type Field = 'nombre' | 'email' | 'mensaje';
/** Valores crudos de los campos a validar. */
export interface ContactValues {
  nombre: string;
  correo: string;
  mensaje: string;
}
/** Error por campo (null = válido). */
export type ContactErrors = Record<Field, string | null>;

/**
 * Calcula el error de cada campo. El correo es opcional: vacío es válido.
 * @param values valores actuales de los campos
 */
export function contactErrors({ nombre, correo, mensaje }: ContactValues): ContactErrors {
  const email = correo.trim();
  return {
    nombre: nombre.trim() ? null : 'Escribe tu nombre.',
    email: !email || EMAIL_RE.test(email) ? null : 'Escribe un correo válido (o déjalo vacío).',
    mensaje: !mensaje.trim()
      ? 'Escribe tu mensaje.'
      : mensaje.length > MESSAGE_MAX ? `Máximo ${MESSAGE_MAX} caracteres.` : null,
  };
}

/** true si ningún campo tiene error. */
export function isValid(errors: ContactErrors): boolean {
  return Object.values(errors).every((error) => error === null);
}
