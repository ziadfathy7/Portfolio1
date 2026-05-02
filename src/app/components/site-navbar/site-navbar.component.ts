import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-site-navbar',
  standalone: true,
  template: `
    <header class="nav-wrap" [class.nav-wrap--scrolled]="scrolled()">
      <div class="page-shell nav-inner">
        <a class="brand" href="#" (click)="closeMobile(); $event.preventDefault(); scrollTo('top')">
          <span class="brand-mark" aria-hidden="true">ZF</span>
          <span class="brand-name">Ziad Fathy</span>
        </a>

        <button
          type="button"
          class="nav-toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-nav"
          (click)="toggleMenu()"
        >
          <i class="fa-solid" [class.fa-bars]="!menuOpen()" [class.fa-xmark]="menuOpen()"></i>
          <span class="sr-only">Menu</span>
        </button>

        <nav id="site-nav" class="nav-links" [class.nav-links--open]="menuOpen()">
          <a href="#about" (click)="closeMobile()"><i class="fa-solid fa-user"></i> About</a>
          <a href="#expertise" (click)="closeMobile()"><i class="fa-solid fa-layer-group"></i> Expertise</a>
          <a href="#projects" (click)="closeMobile()"><i class="fa-solid fa-briefcase"></i> Work</a>
          <a href="#contact" (click)="closeMobile()"><i class="fa-solid fa-paper-plane"></i> Contact</a>
          <a class="nav-cta" href="#contact" (click)="closeMobile()">
            <i class="fa-solid fa-bolt"></i> Let’s talk
          </a>
        </nav>
      </div>
    </header>
  `,
  styles: [
    `
      .nav-wrap {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 50;
        padding: 0.7rem 0;
        border-bottom: 1px solid transparent;
        background: rgba(4, 4, 6, 0.58);
        backdrop-filter: blur(16px) saturate(1.15);
        -webkit-backdrop-filter: blur(16px) saturate(1.15);
        transition:
          border-color 260ms ease,
          background 260ms ease,
          box-shadow 260ms ease,
          backdrop-filter 380ms cubic-bezier(0.22, 1, 0.36, 1),
          -webkit-backdrop-filter 380ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .nav-wrap--scrolled {
        border-bottom-color: rgba(255, 255, 255, 0.08);
        background: rgba(4, 4, 6, 0.72);
        backdrop-filter: blur(42px) saturate(1.45);
        -webkit-backdrop-filter: blur(42px) saturate(1.45);
        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
      }
      .nav-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      .brand {
        display: inline-flex;
        align-items: center;
        gap: 0.65rem;
        text-decoration: none;
        color: inherit;
      }
      .brand-mark {
        width: 2.35rem;
        height: 2.35rem;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-brand);
        font-weight: 700;
        font-size: 0.88rem;
        background: linear-gradient(145deg, #2c323c 0%, #4a5568 50%, #1a1e24 100%);
        color: #e8eaed;
        letter-spacing: 0.06em;
        border: 1px solid rgba(184, 149, 108, 0.35);
      }
      .brand-name {
        font-family: var(--font-brand);
        font-weight: 700;
        font-size: 0.95rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        line-height: 1.2;
        background: var(--gradient-gold);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 1px 12px rgba(142, 104, 28, 0.28));
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 0.35rem;
      }
      .nav-links a {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.45rem 0.75rem;
        border-radius: 10px;
        font-size: 0.9rem;
        color: var(--text-secondary);
        transition: color 180ms ease, background 180ms ease;
      }
      .nav-links a i {
        font-size: 0.85rem;
        opacity: 0.85;
      }
      .nav-links a:hover {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.04);
      }
      .nav-cta {
        margin-left: 0.25rem;
        border: 1px solid rgba(184, 149, 108, 0.45);
        background: rgba(255, 255, 255, 0.06);
        color: #e8eaed !important;
      }
      .nav-cta:hover {
        background: rgba(184, 149, 108, 0.12) !important;
        border-color: rgba(184, 149, 108, 0.65);
      }
      .nav-toggle {
        display: none;
        align-items: center;
        justify-content: center;
        width: 2.6rem;
        height: 2.6rem;
        border-radius: 12px;
        border: 1px solid var(--line);
        background: rgba(255, 255, 255, 0.03);
        color: var(--text-primary);
        cursor: pointer;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        border: 0;
      }
      @media (max-width: 860px) {
        .nav-toggle {
          display: inline-flex;
        }
        .nav-links {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 1rem;
          right: 1rem;
          padding: 0.75rem;
          flex-direction: column;
          align-items: stretch;
          gap: 0.25rem;
          border-radius: 16px;
          border: 1px solid var(--line);
          background: rgba(10, 8, 12, 0.96);
          backdrop-filter: blur(16px);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          display: none;
        }
        .nav-links--open {
          display: flex;
        }
        .nav-cta {
          margin-left: 0;
          justify-content: center;
        }
      }
    `
  ]
})
export class SiteNavbarComponent {
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMobile(): void {
    this.menuOpen.set(false);
  }

  scrollTo(target: string): void {
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
