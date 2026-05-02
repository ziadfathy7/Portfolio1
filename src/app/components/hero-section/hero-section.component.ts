import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  template: `
    <header class="hero">
      <div class="page-shell hero-grid">
        <div class="hero-lead" data-aos="fade-up">
          <p class="pill"><span aria-hidden="true">⚡</span> Software Engineer · POS Implementation · Cairo</p>
          <p class="hero-kicker text-gradient-gold">Software Engineer · POS Implementation Engineer</p>
        </div>
        <div class="hero-copy" data-aos="fade-up">
          <div class="hero-name-wrap">
            <h1 class="hero-name">
              <span class="signature-glow">
                <span class="signature-line">Ziad Fathy Elsayed</span>
              </span>
            </h1>
          </div>
          <p class="hero-line">
            I build reliable software and implement <strong class="text-gradient-gold-soft">Oracle / MICROS Simphony</strong
            >-class POS rollouts for hospitality &amp; retail — from configuration to go-live.
          </p>
          <div class="actions">
            <a class="btn btn-primary" href="#projects"><i class="fa-solid fa-wand-magic-sparkles"></i> View work</a>
            <a class="btn btn-secondary" href="#contact"><i class="fa-solid fa-envelope-open-text"></i> Connect</a>
          </div>
          <ul class="hero-chips">
            <li><i class="fa-solid fa-server"></i> Deploy &amp; configure</li>
            <li><i class="fa-solid fa-shield-halved"></i> Go-live readiness</li>
            <li><i class="fa-solid fa-headset"></i> Hypercare support</li>
          </ul>
        </div>

        <div class="hero-visual" data-aos="zoom-in" data-aos-delay="120">
          <div class="photo-stack">
            <div class="photo-aura" aria-hidden="true"></div>
            <div class="photo-ring"></div>
            <div class="photo-cutout">
              <img
                class="photo"
                [src]="photoSrc"
                (error)="onPhotoError($event)"
                width="440"
                height="560"
                decoding="async"
                fetchpriority="high"
                alt="Ziad Fathy Elsayed — Software Engineer and POS Implementation Engineer"
              />
            </div>
          </div>
          <div class="hero-meta glass-card">
            <p class="meta-label"><i class="fa-solid fa-location-dot"></i> Cairo, Egypt</p>
            <p class="meta-value text-gradient-gold-soft">ACT · Oracle POS · Simphony ecosystem</p>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [
    `
      .hero {
        padding: 2.5rem 0 2.75rem;
      }
      .hero-grid {
        display: grid;
        grid-template-columns: 1.05fr 0.95fr;
        column-gap: 2.25rem;
        row-gap: 0.85rem;
        align-items: center;
      }
      .hero-lead {
        grid-column: 1 / -1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.65rem;
        width: 100%;
        margin-bottom: 0;
      }
      .hero-copy {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        max-width: 100%;
        overflow: visible;
      }
      .hero-kicker {
        margin: 0;
        font-size: clamp(0.82rem, 0.55vw + 0.74rem, 0.95rem);
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        line-height: 1.45;
        max-width: none;
        white-space: nowrap;
      }
      .hero-name-wrap {
        position: relative;
        width: 100%;
        max-width: 100%;
        margin: 0.65rem 0 1rem;
        padding: 0.85rem 0.65rem 0.85rem 1.2rem;
        overflow: visible;
      }
      .hero-name-wrap::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.5rem;
        bottom: 0.5rem;
        width: 3px;
        border-radius: 4px;
        background: linear-gradient(180deg, #d4b038 0%, #a88722 40%, #6e5a42 100%);
        box-shadow: 0 0 18px rgba(158, 118, 30, 0.55);
      }
      .hero-name {
        margin: 0;
        line-height: 1.65;
        overflow: visible;
        padding: 0.15em 0 0.45em;
      }
      .signature-glow {
        display: inline-block;
        max-width: 100%;
        line-height: 1.65;
        padding: 0.22em 0.55em 0.08em 0.06em;
        overflow: visible;
        filter: drop-shadow(0 4px 22px rgba(142, 104, 28, 0.35));
      }
      .signature-line {
        font-family: var(--font-signature);
        font-weight: 400;
        font-size: clamp(2.2rem, 7vw, 3.45rem);
        letter-spacing: 0.02em;
        display: inline-block;
        line-height: 1.65;
        padding: 0.22em 0.72em 0.38em 0.06em;
        overflow: visible;
        background: linear-gradient(
          118deg,
          #efe8dc 0%,
          #dcc788 18%,
          #bd9428 38%,
          #9e7e1f 58%,
          #cfc098 78%,
          #b08622 100%
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .hero-line {
        margin: 0 0 1.15rem;
        color: var(--text-secondary);
        font-size: 1.06rem;
        line-height: 1.68;
        max-width: 42ch;
      }
      .hero-line strong {
        font-weight: 600;
      }
      .actions {
        display: flex;
        gap: 0.85rem;
        flex-wrap: wrap;
        margin-bottom: 1.2rem;
      }
      .hero-chips {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.55rem;
      }
      .hero-chips li {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.4rem 0.72rem;
        border-radius: 999px;
        border: 1px solid rgba(201, 162, 39, 0.22);
        background: rgba(255, 255, 255, 0.04);
        font-size: 0.8rem;
        color: #d2d8e0;
      }
      .hero-chips i {
        color: #c9a227;
        font-size: 0.82rem;
      }
      .hero-visual {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.1rem;
        justify-self: end;
        max-width: 400px;
        margin-left: auto;
      }
      .photo-stack {
        position: relative;
        width: 100%;
        max-width: 340px;
      }
      .photo-aura {
        position: absolute;
        inset: -14% -10% -10% -10%;
        background: radial-gradient(
          ellipse 58% 72% at 50% 42%,
          rgba(201, 162, 39, 0.28),
          rgba(90, 110, 130, 0.15) 48%,
          transparent 72%
        );
        filter: blur(34px);
        z-index: 0;
        pointer-events: none;
      }
      .photo-ring {
        position: absolute;
        inset: -4px;
        border-radius: 24px;
        background: linear-gradient(
          145deg,
          rgba(201, 162, 39, 0.55) 0%,
          rgba(90, 110, 130, 0.45) 45%,
          rgba(40, 36, 32, 0.95) 100%
        );
        z-index: 1;
        pointer-events: none;
        opacity: 0.96;
      }
      .photo-cutout {
        position: relative;
        z-index: 2;
        border-radius: 21px;
        overflow: hidden;
        background: #0a0d12;
        isolation: isolate;
        min-height: 120px;
        box-shadow:
          0 28px 64px rgba(0, 0, 0, 0.65),
          0 0 0 1px rgba(201, 162, 39, 0.2),
          0 0 72px rgba(201, 162, 39, 0.12);
      }
      .photo {
        display: block;
        width: 100%;
        height: auto;
        vertical-align: middle;
        object-fit: cover;
        object-position: center 15%;
      }
      .hero-meta {
        width: 100%;
        max-width: 340px;
        padding: 0.9rem 1.05rem;
        position: static;
      }
      .meta-label {
        margin: 0 0 0.35rem;
        font-size: 0.8rem;
        color: #a8b4c4;
        display: flex;
        align-items: center;
        gap: 0.4rem;
      }
      .meta-value {
        margin: 0;
        font-size: 0.88rem;
        font-weight: 600;
        line-height: 1.45;
      }
      @media (max-width: 920px) {
        .hero-grid {
          grid-template-columns: 1fr;
          row-gap: 1rem;
        }
        .hero-lead {
          grid-column: 1;
        }
        .hero-visual {
          justify-self: center;
          grid-column: 1;
          order: -1;
          margin-left: 0;
        }
      }
      @media (max-width: 520px) {
        .hero-kicker {
          white-space: normal;
          letter-spacing: 0.12em;
        }
      }
    `
  ]
})
export class HeroSectionComponent {
  /** Root `public/` copy (see angular.json) — avoids relative URL issues. */
  photoSrc = '/ziad-profile.png';
  private readonly fallbacks = ['/assets/ziad-profile.png', 'assets/ziad-profile.png'] as const;
  private fallbackIdx = 0;

  onPhotoError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (this.fallbackIdx < this.fallbacks.length) {
      img.src = this.fallbacks[this.fallbackIdx];
      this.fallbackIdx += 1;
    }
  }
}
