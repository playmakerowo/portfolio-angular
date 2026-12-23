/**
 * Datos de contacto compartidos por navbar, pie, CV y formulario de contacto.
 */

/**
 * Enlaces de contacto (constantes, `as const`).
 * - `cv`: PDF en src/assets/files (mismo origen).
 * - `email`: con prefijo `mailto:`; el formulario lo quita para componer su propio mailto.
 * - `linkedin`, `github`: perfiles externos (se abren con rel="noopener noreferrer").
 * - `whatsapp`: base wa.me; el formulario añade `?text=` codificado.
 * - `web3formsKey`: vacío ('') desactiva el envío en la página y el formulario usa mailto.
 */
export const CONTACT = {
  cv: 'assets/files/JorgeVillagraCV.pdf',
  email: 'mailto:jorgevillagrafredes@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jorge-villagra-49ba4329b/',
  whatsapp: 'https://wa.me/56936593461',
  github: 'https://github.com/playmakerowo',
  // Access key pública de Web3Forms (https://web3forms.com)
  // SECURITY: es pública por diseño (va en el bundle); solo permite enviar mensajes al correo
  // registrado en Web3Forms, no leerlos. Si se abusa, se rota desde el panel de Web3Forms.
  web3formsKey: 'dd670f9d-3326-4f13-b7b2-98a05e121751',
} as const;
