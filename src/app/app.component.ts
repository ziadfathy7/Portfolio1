import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteNavbarComponent } from './components/site-navbar/site-navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteNavbarComponent],
  template: `
    <app-site-navbar />
    <main class="site-main">
      <router-outlet />
    </main>
  `
})
export class AppComponent {}
