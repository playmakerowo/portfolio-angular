import { Component } from '@angular/core';
import { CONTACT } from '../../data/contact.data';
import { CvButtonComponent } from '../cv-button/cv-button.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CvButtonComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly contact = CONTACT;
}
