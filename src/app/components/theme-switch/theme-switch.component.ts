import { Component, inject } from '@angular/core';

import { ThemeService } from '../../core/theme.service';

/** Interruptor de tema: apagado = oscuro (círculo a la izquierda), encendido = claro (a la derecha). */
@Component({
  selector: 'app-theme-switch',
  templateUrl: './theme-switch.component.html',
  styleUrl: './theme-switch.component.scss'
})
export class ThemeSwitchComponent {
  readonly themes = inject(ThemeService);
}
