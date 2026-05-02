import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-shell',
  standalone: true,
  template: `
    <section class="section-block" [id]="id()">
      <div class="page-shell">
        <span class="pill" data-aos="fade-right">{{ eyebrow() }}</span>
        <h2 class="section-title" data-aos="fade-up">{{ title() }}</h2>
        @if (intro()) {
          <p class="section-intro" data-aos="fade-up" data-aos-delay="80">{{ intro() }}</p>
        }
        <ng-content></ng-content>
      </div>
    </section>
  `
})
export class SectionShellComponent {
  readonly id = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly intro = input<string>('');
}
