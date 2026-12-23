/**
 * Lista blanca de URLs incrustables en el modal (demos de proyectos y credenciales).
 * Es la única puerta hacia `bypassSecurityTrustResourceUrl` en DemoModalComponent.
 */

/**
 * Tipo de contenido incrustable; determina la política de sandbox del iframe.
 * - `demo`: demos propias en GitHub Pages (mismo origen que el portafolio → sin allow-same-origin por defecto).
 * - `credential`: certificados de terceros en otro origen (ver SECURITY en demo-modal.component.ts).
 */
export type EmbedKind = 'demo' | 'credential';

/** Regla de la lista blanca: un origen exacto y los prefijos de ruta permitidos en él. */
interface EmbedRule {
  readonly origin: string;
  readonly paths: readonly string[];
  readonly kind: EmbedKind;
}

// SECURITY: `frame-src` de la CSP en index.html debe reflejar exactamente origin + cada ruta de
// EMBED_RULES. Para añadir una entrada: agregar la ruta aquí y la URL completa en frame-src.
// Demos: solo repos propios. Credenciales: solo rutas de iframe oficiales del emisor.
const EMBED_RULES: readonly EmbedRule[] = [
  { origin: 'https://playmakerowo.github.io', paths: ['/pokedex/', '/Games-Questions/'], kind: 'demo' },
  { origin: 'https://www.hackerrank.com', paths: ['/certificates/iframe/'], kind: 'credential' },
];

/**
 * Devuelve el tipo de contenido si la URL es https, sin credenciales, de un origen permitido y en
 * una ruta de su lista blanca; si no, null.
 * SECURITY: se parsea con `URL` (no regex) para evitar trucos como `https://evil.com@playmakerowo.github.io`
 * o `javascript:`; URLs inválidas → null.
 */
export function embedKind(url: string): EmbedKind | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return null;
    const rule = EMBED_RULES.find(
      (r) => r.origin === parsed.origin && r.paths.some((path) => parsed.pathname.startsWith(path)),
    );
    return rule?.kind ?? null;
  } catch {
    return null;
  }
}

/** true si la URL puede incrustarse en el modal (cualquier tipo). */
export function isEmbeddableUrl(url: string): boolean {
  return embedKind(url) !== null;
}
