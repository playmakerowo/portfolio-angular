/**
 * Enlaces puros del formulario de contacto: asunto, mailto de respaldo y WhatsApp.
 * SECURITY: todo texto del usuario va con encodeURIComponent (no puede inyectar parámetros
 * extra como `&cc=`/`&bcc=` ni romper la URL).
 */
import { CONTACT } from '../../../data/contact.data';
import type { ContactValues } from './contact-validation';

/** Asunto fijo de los mensajes recibidos. */
export const CONTACT_SUBJECT = 'Contacto desde portafolio';

/** Correo de destino sin el prefijo `mailto:`. */
export const CONTACT_EMAIL = CONTACT.email.replace(/^mailto:/, '');

/**
 * Enlace a WhatsApp con texto inicial.
 * SECURITY: texto codificado con encodeURIComponent; se abre con rel="noopener noreferrer".
 */
export const WHATSAPP_HREF =
  `${CONTACT.whatsapp}?text=${encodeURIComponent('Hola Jorge, vi tu portafolio y me gustaría conversar.')}`;

/** Asunto fijo + nombre, para identificar el mensaje en la bandeja. */
export function contactSubject(nombre: string): string {
  const name = nombre.trim();
  return name ? `${CONTACT_SUBJECT} — ${name}` : CONTACT_SUBJECT;
}

/**
 * mailto con los datos del formulario, usado como respaldo sin access key.
 * @param values valores actuales de los campos
 */
export function mailtoHref({ nombre, correo, mensaje }: ContactValues): string {
  const subject = encodeURIComponent(contactSubject(nombre));
  const from = correo.trim() ? ` <${correo.trim()}>` : '';
  const body = encodeURIComponent(`Nombre: ${nombre.trim()}${from}\n\n${mensaje.trim()}`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
