/**
 * Utilidades de viewport compartidas por las directivas de `shared/` (reveal, count-up, parallax).
 */

/**
 * Indica si se pueden ejecutar animaciones ligadas al scroll.
 * A11Y: false con prefers-reduced-motion; PERF: false sin IntersectionObserver (no se anima nada).
 */
export function motionAllowed(): boolean {
  return 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Observa un elemento y devuelve la función que detiene la observación.
 * PERF: un IntersectionObserver por elemento en lugar de listeners de scroll.
 * Limpieza: el llamador debe invocar la función devuelta (p. ej. en ngOnDestroy).
 */
export function observeViewport(
  element: Element,
  onChange: (visible: boolean) => void,
  options?: IntersectionObserverInit,
): () => void {
  const observer = new IntersectionObserver(
    (entries) => onChange(entries[entries.length - 1].isIntersecting),
    options,
  );
  observer.observe(element);
  return () => observer.disconnect();
}
