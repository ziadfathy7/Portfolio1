import { Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    <span class="skill-badge">
      @if (icon()) {
        <i [class]="icon()!" aria-hidden="true"></i>
      }
      {{ label() }}
    </span>
  `,
  styles: [
    `
      .skill-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.45rem 0.85rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.04);
        color: #c5cdd6;
        font-size: 0.84rem;
        font-weight: 500;
      }
      .skill-badge i {
        opacity: 0.9;
        font-size: 0.88rem;
      }
    `
  ]
})
export class BadgeComponent {
  readonly label = input.required<string>();
  readonly icon = input<string | undefined>(undefined);
}
