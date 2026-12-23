/**
 * Panel "Certificaciones" de la sección Experiencia. Recibe `CERTIFICATIONS`
 * (data/experience.data.ts) desde ExperienciaComponent.
 */
import { ChangeDetectionStrategy, Component, input, viewChild } from '@angular/core';
import { Certification } from '../../../data/experience.data';
import { DemoModalComponent, isEmbeddableUrl } from '../../demo-modal/demo-modal.component';

/**
 * Panel "Certificaciones": tarjetas individuales y grupos a todo el ancho.
 * Se aplica sobre un `<section>` (selector de atributo) para no añadir un nodo envolvente.
 * Las credenciales con `embed` (lista blanca) o `image` se abren en el modal; el resto, en pestaña nueva.
 */
// SECURITY: los enlaces a credenciales abren en pestaña nueva con rel="noopener noreferrer" (ver plantilla);
// el modal vuelve a validar `embed` contra la lista blanca antes de incrustarlo.
@Component({
  selector: 'section[app-certifications]',
  imports: [DemoModalComponent],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'panel card card--accent', 'aria-labelledby': 'certificaciones-title' },
})
export class CertificationsComponent {
  /** Certificaciones a mostrar; las que tienen `items` se pintan como grupo con chips. */
  readonly items = input.required<readonly Certification[]>();

  private readonly modal = viewChild.required<DemoModalComponent>('modal');

  /** true si la credencial puede mostrarse en el modal (iframe en lista blanca o imagen). */
  opensInModal(cert: Certification): boolean {
    return !!cert.url && ((!!cert.embed && isEmbeddableUrl(cert.embed)) || !!cert.image);
  }

  /** Abre la credencial en el modal; el botón pulsado recibe el foco al cerrar (A11Y). */
  openCredential(cert: Certification, event: MouseEvent): void {
    if (!cert.url) return;
    this.modal().openCredential(cert.name, cert.url, event.currentTarget as HTMLElement, cert.embed, cert.image);
  }
}
