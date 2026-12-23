/**
 * Formulario de la sección Contacto (ContactoComponent). Estado con signals, validación propia
 * (sin Forms, ver contact-validation.ts), envío a Web3Forms o respaldo mailto (contact-links.ts).
 */
import { ChangeDetectionStrategy, Component, ElementRef, Injector, OnDestroy } from '@angular/core';
import { afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { CONTACT } from '../../../data/contact.data';
import { CONTACT_EMAIL, WHATSAPP_HREF, contactSubject, mailtoHref } from './contact-links';
import { Field, MESSAGE_MAX, contactErrors, isValid } from './contact-validation';
import { SEND_TIMEOUT_MS, sendWeb3Forms } from './web3forms';

/** Bloqueo de reenvío tras un envío correcto. SECURITY: rate limit en cliente (no sustituye al de Web3Forms). */
const COOLDOWN_MS = 30000;

/** Estado del envío en la página: controla etiqueta del botón y mensaje de estado. */
export type SendStatus = 'idle' | 'sending' | 'success' | 'error';

/**
 * Formulario de contacto: Web3Forms en la página (con access key) o mailto como respaldo, y WhatsApp.
 * Limpieza: `ngOnDestroy` aborta la petición en curso y cancela el temporizador de cooldown.
 */
@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFormComponent implements OnDestroy {
  private readonly injector = inject(Injector);
  readonly email = CONTACT_EMAIL;
  readonly max = MESSAGE_MAX;
  readonly whatsapp = WHATSAPP_HREF;
  /** Con access key se envía en la página; sin ella, se usa mailto. */
  private readonly accessKey: string = CONTACT.web3formsKey;
  /** true si hay access key: envío en la página; false: el botón abre el cliente de correo. */
  readonly inPage = this.accessKey.trim().length > 0;

  /** Valores de los campos (se actualizan en `update`). */
  readonly nombre = signal(''); readonly correo = signal(''); readonly mensaje = signal('');
  /** Honeypot. SECURITY: si un bot lo marca, `send` simula éxito sin llamar a la API. */
  readonly botcheck = signal(false);

  /** Los errores solo se muestran tras el primer intento de envío. */
  readonly submitted = signal(false);
  /** Modo mailto: se abrió el cliente de correo (muestra aviso con enlace de reintento). */
  readonly sent = signal(false);
  readonly status = signal<SendStatus>('idle');
  /** Texto del error mostrado en la región de estado. */
  readonly errorMessage = signal('');
  /** true durante COOLDOWN_MS tras un envío correcto (botón deshabilitado). */
  readonly coolingDown = signal(false);
  private cooldownTimer?: ReturnType<typeof setTimeout>;
  /** Controlador de la petición en curso; se aborta por timeout, reenvío o destrucción. */
  private controller?: AbortController;
  /** Región de estado (role=status/alert) que recibe el foco tras enviar. */
  private readonly statusEl = viewChild<ElementRef<HTMLElement>>('statusMsg');

  private readonly values = computed(() => ({ nombre: this.nombre(), correo: this.correo(), mensaje: this.mensaje() }));
  /** Error por campo (null = válido). */
  readonly errors = computed(() => contactErrors(this.values()));
  readonly valid = computed(() => isValid(this.errors()));
  /** mailto de respaldo (SECURITY: codificado en contact-links.ts). */
  readonly mailtoHref = computed(() => mailtoHref(this.values()));
  /** Evita doble envío: deshabilitado mientras se envía o durante el cooldown. */
  readonly submitDisabled = computed(() => this.status() === 'sending' || this.coolingDown());
  /** Texto del botón según modo (página/mailto) y estado. */
  readonly submitLabel = computed(() => this.status() === 'sending' ? 'Enviando…' : this.inPage ? 'Enviar mensaje' : 'Enviar correo');

  /** Error visible de un campo (solo tras el primer intento de envío). */
  error(field: Field): string | null { return this.submitted() ? this.errors()[field] : null; }

  /** Handler de `input`: guarda el valor y limpia avisos de un envío anterior. */
  update(field: Field, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    (field === 'email' ? this.correo : this[field]).set(value);
    this.sent.set(false);
    if (this.status() === 'success' || this.status() === 'error') this.status.set('idle');
  }

  /** Handler del checkbox honeypot. */
  updateBotcheck(event: Event): void { this.botcheck.set((event.target as HTMLInputElement).checked); }

  /** Handler de `submit`: valida y envía en la página o navega a la URL mailto. */
  submit(event: Event, form: HTMLFormElement): void {
    event.preventDefault();
    if (this.submitDisabled()) return;
    this.submitted.set(true);
    if (!this.valid()) {
      // A11Y: lleva el foco al primer campo con error.
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    if (this.inPage) return void this.send(form);
    window.location.href = this.mailtoHref();
    this.sent.set(true);
  }

  /**
   * Envía a Web3Forms con timeout (SEND_TIMEOUT_MS) y actualiza el estado.
   * Errores: distingue tiempo agotado (AbortError) de fallo genérico; nunca muestra detalles del servidor.
   */
  private async send(form: HTMLFormElement): Promise<void> {
    this.status.set('sending');
    this.errorMessage.set('');
    // SECURITY: honeypot marcado → bot. Éxito simulado sin enviar nada (no revela la detección).
    if (this.botcheck()) return this.finishSuccess(form);
    // SECURITY: aborta cualquier envío previo y fija un timeout para no dejar peticiones colgadas.
    this.controller?.abort();
    const controller = (this.controller = new AbortController());
    const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      await sendWeb3Forms(this.accessKey, {
        name: this.nombre().trim(),
        subject: contactSubject(this.nombre()),
        message: this.mensaje().trim(),
        email: this.correo().trim() || undefined,
      }, controller.signal);
      this.finishSuccess(form);
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      const reason = timedOut ? 'El envío tardó demasiado.' : 'No se pudo enviar el mensaje.';
      this.errorMessage.set(`${reason} Inténtalo de nuevo o escríbeme por correo.`);
      this.status.set('error');
      this.focusStatus();
    } finally {
      clearTimeout(timer);
      if (this.controller === controller) this.controller = undefined;
    }
  }

  /** Limpia el formulario, muestra el éxito e inicia el cooldown anti-reenvío. */
  private finishSuccess(form: HTMLFormElement): void {
    form.reset();
    [this.nombre, this.correo, this.mensaje].forEach((field) => field.set(''));
    this.botcheck.set(false); this.submitted.set(false);
    this.status.set('success');
    this.coolingDown.set(true);
    clearTimeout(this.cooldownTimer);
    this.cooldownTimer = setTimeout(() => this.coolingDown.set(false), COOLDOWN_MS);
    this.focusStatus();
  }

  /** Foco al mensaje de estado tras el siguiente render (sin timers; ligado al injector). A11Y: se anuncia el resultado. */
  private focusStatus(): void {
    afterNextRender(() => this.statusEl()?.nativeElement.focus(), { injector: this.injector });
  }

  /** Limpieza: aborta la petición en curso y el temporizador de cooldown. */
  ngOnDestroy(): void { this.controller?.abort(); clearTimeout(this.cooldownTimer); }
}
