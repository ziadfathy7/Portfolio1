import { Component } from '@angular/core';
import { SectionShellComponent } from '../../shared/components/section-shell/section-shell.component';
import { CaseStudyCardComponent } from '../../shared/components/case-study-card/case-study-card.component';

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [SectionShellComponent, CaseStudyCardComponent],
  template: `
    <app-section-shell
      id="projects"
      eyebrow="📂 Selected work"
      title="Products I’ve built · rollouts I’ve led."
      intro="Snapshot of shipped products (Angular / APIs / UX) beside hospitality POS rollouts—same rigor whether it’s code in repo or terminals on the floor."
    >
      <div class="card-grid">
        <app-case-study-card
          tag="🤖 CIVIX · AI civic tech"
          title="CIVIX — AI-powered civic engagement"
          summary="Citizens report issues from mobile with photos; an AI pipeline classifies reports and ranks urgency so responders focus on the highest-risk items first."
          [points]="[
            'Angular + PrimeNG UI · REST APIs for tracking & workflows',
            'AI categorization + danger-based prioritization for issue queues'
          ]"
          impact="Faster triage and clearer signal for public-sector / civic operations."
        />

        <app-case-study-card
          tag="🎬 CineVerse"
          title="Movie discovery platform"
          summary="Angular app for browsing and searching trending titles with live data from a third-party movies API."
          [points]="[
            'Search, discovery UX, and resilient API consumption',
            'PrimeNG + responsive layout patterns'
          ]"
          impact="Polished consumer UX with real-time catalog freshness."
        />

        <app-case-study-card
          tag="🏨 Hotel F&amp;B POS"
          title="Hotel restaurant rollout"
          summary="POS deployment for hotel F&amp;B: stations, menu, roles, billing alignment with front office."
          [points]="[
            'Menu, modifiers, tax, room-charge paths validated',
            'Cashier / supervisor controls &amp; end-of-day readiness'
          ]"
          impact="Smoother peak service with fewer billing exceptions at cutover."
        />

        <app-case-study-card
          tag="🍽️ Restaurant go-live"
          title="Full-service restaurant onboarding"
          summary="Installation through stabilization: train staff, tune workflows, close launch incidents quickly."
          [points]="[
            'Production install + environment readiness',
            'Shift training on orders, payments, void policies'
          ]"
          impact="Stable first week of operations with confident floor teams."
        />
      </div>
    </app-section-shell>
  `
})
export class ProjectsSectionComponent {}
