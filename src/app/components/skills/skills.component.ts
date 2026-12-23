/**
 * Sección de habilidades (dentro de la banda de Experiencia en la home): iconos agrupados por área.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

/** Tecnología con icono. Añadir una: poner el archivo en assets/img/skills/<icon>.<ext> y una entrada abajo. */
interface Skill {
  /** Nombre de archivo del icono, sin extensión. */
  icon: string;
  /** Nombre visible (los iconos son decorativos, alt=""). */
  name: string;
  /** Extensión del archivo de icono (por defecto 'png'). */
  ext?: 'png' | 'svg';
}

/** Grupos de habilidades. */
// PERF: iconos con width/height fijos, loading="lazy" y decoding="async" (ver plantilla).
@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  /** Grupos en orden de aparición; cada uno es un panel con título. */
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
        { icon: 'react', name: 'React', ext: 'svg' },
        { icon: 'react-native', name: 'React Native' },
        { icon: 'ionic', name: 'Ionic', ext: 'svg' },
        { icon: 'bootstrap', name: 'Bootstrap', ext: 'svg' },
        { icon: 'tailwindcss', name: 'Tailwind CSS', ext: 'svg' },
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
        { icon: 'django', name: 'Django', ext: 'svg' },
        { icon: 'SQLServer', name: 'SQL Server' },
        { icon: 'postgresql', name: 'PostgreSQL', ext: 'svg' },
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
        { icon: 'googlecloud', name: 'Google Cloud', ext: 'svg' },
        { icon: 'powerbi', name: 'Power BI', ext: 'svg' },
      ],
    },
    {
      title: 'Herramientas de IA',
      skills: [
        { icon: 'opencode', name: 'OpenCode', ext: 'svg' },
        { icon: 'claude', name: 'Claude', ext: 'svg' },
        { icon: 'githubcopilot', name: 'GitHub Copilot', ext: 'svg' },
        { icon: 'ollama', name: 'Ollama', ext: 'svg' },
        { icon: 'openai', name: 'ChatGPT', ext: 'svg' },
      ],
    },
  ];
}
