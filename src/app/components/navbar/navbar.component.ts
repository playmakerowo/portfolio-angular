import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CvButtonComponent } from '../cv-button/cv-button.component';
import { ThemeSwitchComponent } from '../theme-switch/theme-switch.component';
import { CONTACT } from '../../data/contact.data';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CvButtonComponent, ThemeSwitchComponent],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly contact = CONTACT;
}
