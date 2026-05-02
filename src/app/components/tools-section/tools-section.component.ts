import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-tools-section',
  standalone: true,
  imports: [SectionShellComponent, BadgeComponent],
  template: `
    <app-section-shell
      id="tools"
      eyebrow="🔧 Stack"
      title="Systems &amp; tools I operate with."
      intro="The tech labels behind my day job—Oracle hospitality POS, languages and frameworks I ship with, and the glue work (APIs, Git, databases) that keeps rollouts repeatable."
    >
      <div class="badge-row">
        @for (item of tools; track item.label) {
          <app-badge [label]="item.label" [icon]="item.icon" />
        }
      </div>
    </app-section-shell>
  `,
  styles: [
    `
      .badge-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;
      }
    `
  ]
})
export class ToolsSectionComponent {
  readonly tools: { label: string; icon: string }[] = [
    { label: 'Oracle / Simphony POS', icon: 'fa-solid fa-receipt' },
    { label: 'Oracle Hospitality · SQL', icon: 'fa-solid fa-database' },
    { label: 'REST APIs', icon: 'fa-solid fa-plug' },
    { label: 'Angular · TypeScript · RxJS', icon: 'fa-brands fa-angular' },
    { label: '.NET · C# · EF Core · LINQ', icon: 'fa-brands fa-microsoft' },
    { label: 'SQL Server', icon: 'fa-solid fa-server' },
    { label: 'PrimeNG · Bootstrap', icon: 'fa-solid fa-layer-group' },
    { label: 'HTML · CSS · SASS', icon: 'fa-brands fa-css3-alt' },
    { label: 'OOP · SOLID · Design patterns', icon: 'fa-solid fa-cubes' },
    { label: 'Git · GitHub', icon: 'fa-brands fa-github' },
    { label: 'Linux', icon: 'fa-brands fa-linux' },
    { label: 'Networking (CCNA)', icon: 'fa-solid fa-network-wired' }
  ];
}
