/**
 * Modal (`<dialog>`) que muestra contenido externo: demos web de proyectos (iframe aislado) y
 * credenciales (iframe del emisor o imagen con enlace de verificación).
 * Montado en ProjectsComponent (demos) y CertificationsComponent (credenciales).
 */
import { ChangeDetectionStrategy, Component, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { embedKind } from './embed-allowlist';

import { DemoRequest, ModalImage } from './demo-modal.types';

export { isEmbeddableUrl } from './embed-allowlist';
export type { DemoRequest, ModalImage } from './demo-modal.types';

/** Política de sandbox del iframe; cada valor es una rama estática en la plantilla. */
type SandboxPolicy = 'isolated' | 'same-origin' | 'credential';

/** Contador para ids únicos (puede haber varios modales en la página). */
let nextId = 0;

/**
 * Diálogo modal nativo con iframe o imagen.
 * A11Y: `showModal()` aporta trampa de foco, Esc y fondo inerte; al cerrar el foco vuelve al botón de origen.
 * Efectos secundarios: bloquea el scroll del body mientras está abierto (se restaura en `onClosed`).
 */
// SECURITY (sandbox):
// - Demos (`isolated`): sin `allow-same-origin`: el portafolio comparte origen (playmakerowo.github.io)
//   con las demos y con allow-scripts + allow-same-origin podrían quitarse el sandbox y acceder al
//   DOM/almacenamiento del portafolio. Excepción por proyecto (`same-origin`, hoy Game Questions).
// - Credenciales (`credential`): allow-scripts + allow-same-origin + allow-popups es aceptable SOLO
//   porque su origen (www.hackerrank.com) difiere del portafolio: la política de mismo origen sigue
//   impidiendo el acceso a nuestro DOM. Nunca usar esta política para URLs de playmakerowo.github.io
//   (embedKind lo garantiza: el tipo sale de la regla de la lista blanca, no del llamador).
@Component({
  selector: 'app-demo-modal',
  templateUrl: './demo-modal.component.html',
  styleUrl: './demo-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DemoModalComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly document = inject(DOCUMENT);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  /** Id del título (aria-labelledby), único por instancia. */
  readonly titleId = `demo-modal-title-${nextId++}`;
  /** Título mostrado en la cabecera. */
  readonly title = signal('');
  /** Título accesible del iframe. */
  readonly frameTitle = signal('');
  /** URL del enlace "Abrir en pestaña nueva" (demo o página de la credencial). */
  readonly url = signal('');
  /** URL confiada para `[src]` del iframe; null desmonta el iframe (detiene la demo al cerrar). */
  readonly safeUrl = signal<SafeResourceUrl | null>(null);
  /** Imagen a mostrar en lugar de iframe (credenciales sin iframe oficial). */
  readonly image = signal<ModalImage | null>(null);
  /** true hasta el evento `load` del iframe (muestra el indicador de carga). */
  readonly loading = signal(false);
  /** Política de sandbox del iframe actual. */
  readonly policy = signal<SandboxPolicy>('isolated');

  /** Elemento al que se devuelve el foco al cerrar. */
  private trigger: HTMLElement | null = null;

  /**
   * Abre una demo. Si la URL no es una demo de la lista blanca, la abre en una pestaña nueva.
   * `sameOrigin` añade `allow-same-origin` al sandbox; solo se respeta tras pasar la lista blanca.
   */
  open(url: string, title: string, trigger?: HTMLElement | null, sameOrigin = false): void {
    if (embedKind(url) !== 'demo') return this.openExternal(url);
    this.show(title, url, trigger);
    // Cambiar de política cambia de rama en la plantilla: se crea un iframe nuevo con su sandbox antes del src.
    this.policy.set(sameOrigin ? 'same-origin' : 'isolated');
    this.frameTitle.set('Demo de ' + title);
    this.setFrame(url);
  }

  /** Atajo para abrir desde un {@link DemoRequest}. */
  openRequest({ url, title, trigger, sameOrigin }: DemoRequest): void {
    this.open(url, title, trigger, sameOrigin);
  }

  /**
   * Abre una credencial: iframe del emisor si `embed` es una credencial de la lista blanca; si no,
   * la imagen; sin ninguna de las dos, `link` en pestaña nueva. `link` es la página verificable.
   */
  openCredential(title: string, link: string, trigger: HTMLElement, embed?: string, image?: ModalImage): void {
    if (embed && embedKind(embed) === 'credential') {
      this.show(title, link, trigger);
      this.policy.set('credential');
      this.frameTitle.set('Credencial: ' + title);
      this.setFrame(embed);
    } else if (image) {
      this.show(title, link, trigger);
      this.image.set(image);
    } else {
      this.openExternal(link);
    }
  }

  /** Cierra el diálogo; la limpieza ocurre en `onClosed` (evento `close`). */
  close(): void {
    const dialog = this.dialog().nativeElement;
    if (dialog.open) dialog.close();
    else this.onClosed();
  }

  /**
   * Evento `close` del dialog (botón, Esc o backdrop): desmonta iframe/imagen (detiene audio/scripts),
   * resetea la política de sandbox, restaura el scroll del body y devuelve el foco.
   */
  onClosed(): void {
    this.safeUrl.set(null);
    this.image.set(null);
    this.policy.set('isolated');
    this.loading.set(false);
    this.document.body.style.overflow = '';
    const trigger = this.trigger;
    this.trigger = null;
    // A11Y: devuelve el foco al botón que abrió el modal.
    trigger?.focus();
  }

  /** Cierra al hacer clic en el backdrop (el target es el propio `<dialog>`, no su contenido). */
  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  /** Fija cabecera y foco de retorno, y muestra el diálogo. */
  private show(title: string, url: string, trigger?: HTMLElement | null): void {
    this.trigger = trigger ?? (this.document.activeElement as HTMLElement | null);
    this.title.set(title);
    this.url.set(url);
    this.document.body.style.overflow = 'hidden';
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
  }

  /** SECURITY: llamar solo tras validar `url` con embedKind (https + origen + ruta en lista blanca). */
  private setFrame(url: string): void {
    this.loading.set(true);
    this.safeUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(url));
  }

  /** SECURITY: fuera de la lista blanca nunca se incrusta; pestaña nueva sin opener ni Referer. */
  private openExternal(url: string): void {
    this.document.defaultView?.open(url, '_blank', 'noopener,noreferrer');
  }
}
