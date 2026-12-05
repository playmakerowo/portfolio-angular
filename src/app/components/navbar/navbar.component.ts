import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CvButtonComponent } from '../cv-button/cv-button.component';
import { ThemeService } from '../../core/theme.service';
import { CONTACT } from '../../data/contact.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CvButtonComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly contact = CONTACT;
  readonly themes = inject(ThemeService);
}
