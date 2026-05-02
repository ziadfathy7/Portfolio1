import { Component } from '@angular/core';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { ExpertiseSectionComponent } from '../../components/expertise-section/expertise-section.component';
import { ProjectsSectionComponent } from '../../components/projects-section/projects-section.component';
import { ExperienceSectionComponent } from '../../components/experience-section/experience-section.component';
import { ToolsSectionComponent } from '../../components/tools-section/tools-section.component';
import { EnterpriseSystemsSectionComponent } from '../../components/enterprise-systems-section/enterprise-systems-section.component';
import { ContactSectionComponent } from '../../components/contact-section/contact-section.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    ExpertiseSectionComponent,
    ProjectsSectionComponent,
    ExperienceSectionComponent,
    ToolsSectionComponent,
    EnterpriseSystemsSectionComponent,
    ContactSectionComponent
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss'
})
export class HomePageComponent {}
