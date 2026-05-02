import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';

@Component({
  selector: 'app-expertise-section',
  standalone: true,
  imports: [SectionShellComponent],
  template: `
    <app-section-shell
      id="expertise"
      eyebrow="🛠️ Expertise"
      title="Implementation, Simphony ecosystem, and full-stack craft."
      intro="Concrete strengths you can rely on: shipping POS in production venues, navigating Simphony hierarchy and CAL workflows, and building or integrating software around those systems."
    >
      <div class="card-grid expertise-grid">
        <article class="glass-card expertise-card">
          <h3><span aria-hidden="true">🚀</span> POS implementation</h3>
          <ul>
            <li>Production deployment, validation, cutover, hypercare</li>
            <li>Menus, pricing, taxes, roles, operational profiles</li>
            <li>Stakeholder-ready documentation and handoffs</li>
          </ul>
        </article>
        <article class="glass-card expertise-card">
          <h3><i class="fa-solid fa-utensils"></i> Oracle MICROS Simphony</h3>
          <ul>
            <li>Enterprise hierarchy, properties &amp; revenue centers</li>
            <li>Workstations, transaction settings, permissions</li>
            <li>CAL packaging / deployment awareness &amp; versioning</li>
            <li>Service → billing → reporting workflow alignment</li>
          </ul>
        </article>
        <article class="glass-card expertise-card">
          <h3><span aria-hidden="true">💻</span> Software engineering</h3>
          <ul>
            <li>Angular, TypeScript, RxJS, PrimeNG, Bootstrap · REST APIs</li>
            <li>C#, .NET, OOP, SOLID, EF Core, LINQ · SQL Server · Oracle Hospitality SQL contexts</li>
            <li>Git, Linux, integration, troubleshooting</li>
          </ul>
        </article>
        <article class="glass-card expertise-card">
          <h3><span aria-hidden="true">🌐</span> Networking</h3>
          <ul>
            <li>CCNA fundamentals, TCP/IP path checks</li>
            <li>POS connectivity: DNS, latency, firewall, segmentation</li>
          </ul>
        </article>
      </div>
    </app-section-shell>
  `,
  styles: [
    `
      .expertise-grid .expertise-card {
        border-color: var(--line);
        background: linear-gradient(165deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012));
        transition:
          transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
          border-color 280ms ease,
          box-shadow 280ms ease,
          background 280ms ease;
      }
      .expertise-grid .expertise-card:hover {
        transform: translateY(-6px);
        border-color: rgba(184, 149, 108, 0.5);
        background: linear-gradient(165deg, rgba(45, 55, 72, 0.35), rgba(255, 255, 255, 0.03));
        box-shadow:
          0 22px 48px rgba(0, 0, 0, 0.42),
          0 0 0 1px rgba(184, 149, 108, 0.12);
      }
      h3 {
        margin: 0 0 0.65rem;
        font-size: 1rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }
      h3 i {
        color: #c4b8cc;
        transition: color 280ms ease;
      }
      .expertise-card:hover h3 i {
        color: #b8956c;
      }
      ul {
        margin: 0;
        padding-left: 1rem;
        display: grid;
        gap: 0.4rem;
        color: #e3dce8;
        font-size: 0.92rem;
        line-height: 1.45;
      }
    `
  ]
})
export class ExpertiseSectionComponent {}
