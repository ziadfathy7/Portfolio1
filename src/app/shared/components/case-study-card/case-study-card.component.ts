import { Component, input } from '@angular/core';

@Component({
  selector: 'app-case-study-card',
  standalone: true,
  template: `
    <article class="glass-card case-card" data-aos="fade-up" data-aos-delay="100">
      <p class="tag">{{ tag() }}</p>
      <h3>{{ title() }}</h3>
      <p>{{ summary() }}</p>
      <ul>
        @for (point of points(); track point) {
          <li>{{ point }}</li>
        }
      </ul>
      <p class="impact">
        <i class="fa-solid fa-chart-line" aria-hidden="true"></i>
        <span><strong>Impact:</strong> {{ impact() }}</span>
      </p>
    </article>
  `,
  styles: [
    `
      .case-card .tag {
        margin: 0 0 0.45rem;
        color: #b8956c;
        letter-spacing: 0.05em;
        font-size: 0.78rem;
        text-transform: uppercase;
      }
      h3 {
        margin: 0 0 0.7rem;
        font-size: 1.1rem;
      }
      p {
        margin: 0 0 0.8rem;
        color: var(--text-secondary);
        line-height: 1.6;
      }
      ul {
        margin: 0 0 0.8rem;
        padding-left: 1rem;
        color: #ddd7e2;
        display: grid;
        gap: 0.35rem;
      }
      .impact {
        margin: 0;
        color: #f5e7ea;
        display: flex;
        gap: 0.45rem;
        align-items: flex-start;
        font-size: 0.92rem;
        line-height: 1.45;
      }
      .impact i {
        margin-top: 0.15rem;
        color: #5ce1a3;
      }
    `
  ]
})
export class CaseStudyCardComponent {
  readonly tag = input.required<string>();
  readonly title = input.required<string>();
  readonly summary = input.required<string>();
  readonly points = input.required<string[]>();
  readonly impact = input.required<string>();
}
