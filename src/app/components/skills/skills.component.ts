import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

interface Skill {
  icon: string;
  name: string;
}

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  readonly groups: readonly { title: string; skills: Skill[] }[] = [
    {
      title: 'Frontend y móvil',
      skills: [
        { icon: 'html', name: 'HTML' },
        { icon: 'css', name: 'CSS' },
        { icon: 'scss', name: 'SCSS' },
        { icon: 'js', name: 'JavaScript' },
        { icon: 'typescript', name: 'TypeScript' },
        { icon: 'angular', name: 'Angular' },
        { icon: 'react-native', name: 'React Native' },
      ],
    },
    {
      title: 'Backend y datos',
      skills: [
        { icon: 'csharp', name: 'C#' },
        { icon: 'dotnet', name: '.NET' },
        { icon: 'EFCore', name: 'EF Core' },
        { icon: 'java', name: 'Java' },
        { icon: 'python', name: 'Python' },
        { icon: 'SQLServer', name: 'SQL Server' },
        { icon: 'mysql', name: 'MySQL' },
        { icon: 'oracle', name: 'Oracle' },
      ],
    },
    {
      title: 'Herramientas',
      skills: [
        { icon: 'git', name: 'Git' },
        { icon: 'bitbucket', name: 'Bitbucket' },
        { icon: 'docker', name: 'Docker' },
        { icon: 'postman', name: 'Postman' },
      ],
    },
  ];
}
