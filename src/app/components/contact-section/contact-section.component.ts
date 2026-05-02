import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [SectionShellComponent],
  template: `
    <app-section-shell
      id="contact"
      eyebrow="📬 Contact"
      title="Let’s build something reliable."
      intro="Open to conversations about Simphony implementations, POS architecture questions, or engineering collaborations—pick the channel that fits your workflow."
    >
      <div class="contact-box glass-card">
        <a class="contact-link" href="mailto:ziadfathy.02@gmail.com">
          <span class="emoji" aria-hidden="true">✉️</span>
          <span>ziadfathy.02&#64;gmail.com</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
        <a
          class="contact-link"
          href="https://www.linkedin.com/in/ziadfat7y/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="emoji" aria-hidden="true">💼</span>
          <span>LinkedIn / in/ziadfat7y</span>
          <i class="fa-brands fa-linkedin-in"></i>
        </a>
        <a class="contact-link" href="https://github.com/ziadfathy7" target="_blank" rel="noopener noreferrer">
          <span class="emoji" aria-hidden="true">💻</span>
          <span>GitHub / ziadfathy7</span>
          <i class="fa-brands fa-github"></i>
        </a>
      </div>
    </app-section-shell>
  `,
  styles: [
    `
      .contact-box {
        display: grid;
        gap: 0.65rem;
        padding: 1rem 1.1rem;
      }
      .contact-link {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        padding: 0.75rem 0.9rem;
        border-radius: 14px;
        border: 1px solid var(--line);
        background: rgba(255, 255, 255, 0.02);
        color: #e2e4e8;
        transition:
          border-color 200ms ease,
          transform 200ms ease,
          background 200ms ease;
      }
      .contact-link:hover {
        border-color: rgba(184, 149, 108, 0.45);
        background: rgba(255, 255, 255, 0.04);
        transform: translateY(-2px);
      }
      .emoji {
        font-size: 1.15rem;
      }
      .contact-link span:nth-of-type(2) {
        flex: 1;
        font-weight: 500;
      }
      .contact-link i:last-child {
        opacity: 0.85;
        color: #b8956c;
      }
    `
  ]
})
export class ContactSectionComponent {}
