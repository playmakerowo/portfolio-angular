/** Indica si se pueden ejecutar animaciones ligadas al scroll. */
export function motionAllowed(): boolean {
  return 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Observa un elemento y devuelve la función que detiene la observación. */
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
