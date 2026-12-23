/**
 * Cliente mínimo de Web3Forms (https://web3forms.com), usado por ContactFormComponent.
 * Sin dependencias: un único `fetch` POST JSON.
 */
/** Endpoint de envío. SECURITY: URL fija (https); el usuario no controla el destino. */
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
/**
 * Límite de espera de la petición; el componente aborta con AbortController al vencer.
 * SECURITY: evita peticiones colgadas indefinidamente y botones bloqueados en "Enviando…".
 */
export const SEND_TIMEOUT_MS = 15000;

/** Datos del mensaje que se envían a Web3Forms. */
export interface ContactMessage {
  /** Nombre del remitente (obligatorio en el formulario). */
  name: string;
  /** Asunto ya compuesto (CONTACT_SUBJECT + nombre). */
  subject: string;
  /** Cuerpo del mensaje (máx. MESSAGE_MAX caracteres, validado en el cliente). */
  message: string;
  /** Correo opcional para responder. */
  email?: string;
}

/**
 * Envía el mensaje. Resuelve si Web3Forms confirma `success`; rechaza en caso contrario.
 * Un `AbortError` indica cancelación o tiempo agotado.
 * @param accessKey Access key pública de Web3Forms (CONTACT.web3formsKey).
 * @param signal Señal de cancelación (timeout o destrucción del componente).
 */
export async function sendWeb3Forms(accessKey: string, msg: ContactMessage, signal: AbortSignal): Promise<void> {
  // SECURITY: la access key es pública por diseño (Web3Forms solo permite enviar al correo
  // registrado; no da acceso de lectura). `botcheck: false` es el honeypot del lado de Web3Forms;
  // el honeypot real del formulario se evalúa antes y nunca llega aquí si está marcado.
  // El cuerpo va como JSON (no HTML): Web3Forms lo trata como texto plano.
  const payload: Record<string, string | boolean> = {
    access_key: accessKey,
    name: msg.name,
    subject: msg.subject,
    message: msg.message,
    from_name: 'Portafolio',
    botcheck: false,
  };
  if (msg.email) {
    payload['email'] = msg.email;
    payload['replyto'] = msg.email;
  }

  const res = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  if (!res.ok || !data?.success) throw new Error('send-failed');
}
