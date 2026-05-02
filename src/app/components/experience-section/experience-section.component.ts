import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [SectionShellComponent],
  template: `
    <app-section-shell
      id="experience"
      eyebrow="💼 Experience"
      title="Career thread"
      intro="A concise path from classroom teaching to enterprise POS delivery—same emphasis on clarity, ownership, and calm execution under deadlines."
    >
      <div class="timeline" data-aos="fade-up">
        <div class="timeline-rail" aria-hidden="true"></div>

        <article class="timeline-item timeline-item--current">
          <div class="dot-wrap">
            <span class="dot"></span>
          </div>
          <div class="glass-card item-body">
            <header class="item-head">
              <div>
                <p class="company"><i class="fa-solid fa-building"></i> ACT Advanced Computer Technology</p>
                <h3>POS Software Implementation Engineer</h3>
                <p class="meta"><i class="fa-regular fa-calendar"></i> Current · Cairo, Egypt</p>
              </div>
              <span class="pill-status">Now</span>
            </header>
            <ul>
              <li>Implement &amp; configure Oracle hospitality POS (incl. MICROS Simphony ecosystem patterns)</li>
              <li>Enterprise rollout: workstations, revenue centers, permissions, CAL-aware delivery</li>
              <li>Go-live readiness, incident handling, operational hypercare</li>
            </ul>
          </div>
        </article>

        <article class="timeline-item">
          <div class="dot-wrap">
            <span class="dot dot--past"></span>
          </div>
          <div class="glass-card item-body">
            <header class="item-head">
              <div>
                <p class="company"><i class="fa-solid fa-school"></i> iSchool</p>
                <h3>Coding Instructor</h3>
                <p class="meta"><i class="fa-regular fa-calendar"></i> Jun 2024 – Aug 2025 · Cairo, Egypt</p>
              </div>
            </header>
            <ul>
              <li>Delivered coding programs for ages 6–16: logic, problem-solving, algorithms, programming basics</li>
              <li>Translated technical ideas into clear, engaging lessons — same clarity I use in client training</li>
            </ul>
          </div>
        </article>
      </div>
    </app-section-shell>
  `,
  styles: [
    `
      .timeline {
        --lane: 2.25rem;
        --rail: 2px;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        padding-left: 0;
      }
      .timeline-rail {
        position: absolute;
        left: calc(var(--lane) * 0.5 - var(--rail) * 0.5);
        top: 0.6rem;
        bottom: 0.6rem;
        width: var(--rail);
        background: linear-gradient(180deg, rgba(212, 175, 97, 0.55), rgba(143, 180, 201, 0.35), rgba(255, 255, 255, 0.08));
        border-radius: 999px;
      }
      .timeline-item {
        position: relative;
        display: grid;
        grid-template-columns: var(--lane) 1fr;
        gap: 0.85rem 1rem;
        align-items: start;
      }
      .dot-wrap {
        position: relative;
        z-index: 2;
        width: var(--lane);
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding-top: 1.35rem;
      }
      .dot {
        position: relative;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
        background: linear-gradient(145deg, #6b93ad, #b89228);
        box-shadow:
          0 0 0 3px rgba(10, 12, 18, 0.95),
          0 0 0 5px rgba(184, 145, 55, 0.55),
          0 0 12px rgba(212, 175, 97, 0.65),
          0 0 28px rgba(180, 134, 34, 0.55),
          0 0 44px rgba(158, 118, 30, 0.35);
      }
      .timeline-item--current .dot::after {
        content: '';
        position: absolute;
        inset: -14px;
        border-radius: 50%;
        pointer-events: none;
        background: radial-gradient(circle at 50% 50%, rgba(212, 175, 97, 0.55), transparent 68%);
        animation: career-dot-glow 2.6s ease-in-out infinite;
        z-index: -1;
      }
      @keyframes career-dot-glow {
        0%,
        100% {
          opacity: 0.65;
          transform: scale(0.92);
        }
        50% {
          opacity: 1;
          transform: scale(1.06);
        }
      }
      .dot--past {
        background: #5c5a68;
        box-shadow:
          0 0 0 3px rgba(10, 12, 18, 0.95),
          0 0 0 4px rgba(255, 255, 255, 0.08);
      }
      .item-body {
        padding: 1.15rem 1.25rem;
      }
      .item-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 0.85rem;
      }
      .company {
        margin: 0 0 0.25rem;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #c9b8a8;
        display: flex;
        align-items: center;
        gap: 0.4rem;
      }
      .company i {
        color: #8fb4c9;
      }
      h3 {
        margin: 0;
        font-family: var(--font-body);
        font-size: 1.15rem;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #f0f3f7;
      }
      .meta {
        margin: 0.35rem 0 0;
        color: #9aa8b8;
        font-size: 0.88rem;
        display: flex;
        align-items: center;
        gap: 0.35rem;
      }
      .pill-status {
        flex-shrink: 0;
        padding: 0.3rem 0.65rem;
        border-radius: 999px;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        border: 1px solid rgba(72, 160, 120, 0.5);
        background: rgba(72, 160, 120, 0.12);
        color: #9dd4b8;
      }
      ul {
        margin: 0;
        padding-left: 1.05rem;
        color: #dde3ea;
        font-size: 0.93rem;
        line-height: 1.5;
        display: grid;
        gap: 0.45rem;
      }
      @media (max-width: 600px) {
        .item-head {
          flex-direction: column;
        }
        .pill-status {
          align-self: flex-start;
        }
      }
    `
  ]
})
export class ExperienceSectionComponent {}
