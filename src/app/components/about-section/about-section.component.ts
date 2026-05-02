import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [SectionShellComponent],
  template: `
    <app-section-shell
      id="about"
      eyebrow="✨ About"
      title="Software Engineer — hands-on builder, enterprise implementer."
      intro="Who I am in practice: POS implementation on live estates, disciplined engineering habits, and how I partner with teams before and after go-live."
    >
      <div class="about-layout">
        <article class="glass-card about-lead" data-aos="fade-up">
          <p class="role-line">
            <i class="fa-solid fa-id-badge"></i>
            <span
              ><strong>Software Engineer</strong> — also serving as <strong>POS Implementation Engineer</strong> at
              <strong>ACT Advanced Computer Technology</strong>, delivering Oracle hospitality POS solutions in the field.</span
            >
          </p>
          <p>
            Day to day I translate operations into working systems: deployment, configuration, validation, and steady
            support when sites go live. I’m comfortable owning technical detail while staying aligned with business outcomes.
          </p>
          <p class="edu">
            <i class="fa-solid fa-graduation-cap"></i>
            B.Sc. Computer Science — Shorouk Academy <span class="muted">(2021 – 2025)</span> · Cairo, Egypt
          </p>
        </article>

        <div class="card-grid about-grid">
          <article class="glass-card" data-aos="fade-up" data-aos-delay="40">
            <h3><i class="fa-brands fa-microsoft"></i> .NET &amp; product engineering</h3>
            <p>
              Hands-on with the <strong>.NET stack</strong> (C#, OOP, EF Core, LINQ, APIs) and modern frontends
              (<strong>Angular</strong>, TypeScript, REST). I’ve shipped an <strong>e‑commerce</strong> site end-to-end and
              product features where reliability and clarity matter.
            </p>
          </article>
          <article class="glass-card highlight-civix" data-aos="fade-up" data-aos-delay="80">
            <h3><span aria-hidden="true">🤖</span> CIVIX — AI civic engagement</h3>
            <p>
              <strong>CIVIX</strong> is an AI-powered platform where citizens report issues from their phones with
              <strong>photos and context</strong>. An <strong>AI model categorizes</strong> each report and
              <strong>prioritizes</strong> it by <strong>severity / danger level</strong> so teams tackle what matters
              first — built with <strong>Angular</strong>, PrimeNG, and REST integrations.
            </p>
          </article>
          <article class="glass-card" data-aos="fade-up" data-aos-delay="120">
            <h3><i class="fa-solid fa-chalkboard-user"></i> Teaching &amp; clarity</h3>
            <p>
              Former <strong>Coding Instructor at iSchool</strong> (young learners): breaking down logic, algorithms, and
              programming fundamentals — the same clarity I bring when training staff on POS workflows.
            </p>
          </article>
        </div>
      </div>
    </app-section-shell>
  `,
  styles: [
    `
      .about-layout {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .about-lead p {
        margin: 0 0 0.85rem;
        color: var(--text-secondary);
        line-height: 1.65;
        font-size: 0.98rem;
      }
      .about-lead p:last-child {
        margin-bottom: 0;
      }
      .role-line {
        display: flex;
        gap: 0.55rem;
        align-items: flex-start;
        color: #ece6f0 !important;
        font-size: 1.02rem !important;
      }
      .role-line i {
        margin-top: 0.2rem;
        color: #8a9aad;
      }
      .edu {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
        padding-top: 0.35rem;
        border-top: 1px solid var(--line);
        margin-top: 0.25rem !important;
        padding-top: 0.85rem !important;
      }
      .edu i {
        color: #7dd3c0;
      }
      .muted {
        color: #9a90a3;
        font-weight: 400;
      }
      .about-grid h3 {
        margin: 0 0 0.55rem;
        font-size: 1rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }
      .about-grid h3 i {
        color: #8a9aad;
      }
      .about-grid p {
        margin: 0;
        color: var(--text-secondary);
        line-height: 1.58;
        font-size: 0.94rem;
      }
      .highlight-civix {
        border-color: var(--line);
      }
    `
  ]
})
export class AboutSectionComponent {}
