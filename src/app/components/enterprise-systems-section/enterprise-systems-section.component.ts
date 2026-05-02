import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';

@Component({
  selector: 'app-enterprise-systems-section',
  standalone: true,
  imports: [SectionShellComponent],
  template: `
    <app-section-shell
      id="enterprise-systems"
      eyebrow="🏢 Enterprise systems"
      title="Oracle MICROS Simphony — where configuration meets operations."
      intro="Why Simphony matters on paper—and what operators actually need: estate modeling, workstation readiness, CAL delivery, and the interfaces that keep finance and service aligned."
    >
      <div class="system-emphasis">
        <article class="glass-card ent-card">
          <p class="label"><span aria-hidden="true">⭐</span> Primary</p>
          <h3><i class="fa-solid fa-shop"></i> Oracle MICROS Simphony</h3>
          <p>
            Property &amp; revenue-center modeling, workstation readiness, packaged client delivery (CAL), and
            configuration governance for multi-site estates.
          </p>
          <ul class="mini">
            <li><i class="fa-solid fa-circle-check"></i> Enterprise permissions &amp; inheritance patterns</li>
            <li><i class="fa-solid fa-circle-check"></i> F&amp;B / retail service workflows &amp; integrated billing</li>
            <li><i class="fa-solid fa-circle-check"></i> Post-install validation &amp; operational hardening</li>
          </ul>
        </article>
        <article class="glass-card ent-card">
          <p class="label"><span aria-hidden="true">🔗</span> Adjacent</p>
          <h3><i class="fa-solid fa-diagram-project"></i> Ecosystem awareness</h3>
          <p>Interfaces, reporting, identity, and network dependencies — visible end-to-end so launches stay controlled.</p>
        </article>
      </div>
    </app-section-shell>
  `,
  styles: [
    `
      .system-emphasis {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 1rem;
      }
      .ent-card {
        border-color: var(--line);
        background: linear-gradient(165deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012));
        transition:
          transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
          border-color 280ms ease,
          box-shadow 280ms ease,
          background 280ms ease;
      }
      .ent-card:hover {
        transform: translateY(-6px);
        border-color: rgba(184, 149, 108, 0.5);
        background: linear-gradient(165deg, rgba(45, 55, 72, 0.35), rgba(255, 255, 255, 0.03));
        box-shadow:
          0 22px 48px rgba(0, 0, 0, 0.42),
          0 0 0 1px rgba(184, 149, 108, 0.12);
      }
      .label {
        margin: 0 0 0.4rem;
        text-transform: uppercase;
        font-size: 0.72rem;
        color: #c9bed4;
        letter-spacing: 0.12em;
        font-weight: 600;
      }
      .ent-card:hover .label {
        color: #b8956c;
      }
      h3 {
        margin: 0 0 0.55rem;
        font-size: 1.05rem;
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }
      h3 i {
        color: #c4b8cc;
        transition: color 280ms ease;
      }
      .ent-card:hover h3 i {
        color: #b8956c;
      }
      p {
        margin: 0 0 0.85rem;
        color: #e6deeb;
        line-height: 1.6;
        font-size: 0.94rem;
      }
      .mini {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.45rem;
      }
      .mini li {
        display: flex;
        gap: 0.45rem;
        align-items: flex-start;
        font-size: 0.9rem;
        color: #ded7e4;
      }
      .mini i {
        margin-top: 0.15rem;
        color: #5ce1a3;
        font-size: 0.78rem;
      }
      @media (max-width: 900px) {
        .system-emphasis {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class EnterpriseSystemsSectionComponent {}
