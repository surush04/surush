import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from './core/services/theme.service';
import { LanguageService } from './core/services/language.service';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { EducationComponent } from './features/education/education.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { HeroComponent } from './features/home/hero.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { SkillsComponent } from './features/skills/skills.component';
import { CustomCursorComponent } from './shared/components/custom-cursor/custom-cursor.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { LoadingScreenComponent } from './shared/components/loading-screen/loading-screen.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ThreeSceneComponent } from './shared/components/three-scene/three-scene.component';

@Component({
  selector: 'app-root',
  imports: [
    LoadingScreenComponent,
    ThreeSceneComponent,
    CustomCursorComponent,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <a class="skip-link" href="#main">{{ t().a11y.skip }}</a>

    <app-loading-screen />

    <!-- WebGL backdrop: the component lazy-loads three.js itself after first render -->
    <app-three-scene />
    <div class="vignette" aria-hidden="true"></div>

    <app-custom-cursor />
    <app-navbar />

    <main id="main">
      <app-hero />
      <app-about />
      <app-experience />
      <app-skills />
      <app-projects />
      <app-education />
      <app-contact />
    </main>

    <app-footer />
  `,
  styles: `
    :host {
      display: block;
      position: relative;
    }
    main {
      position: relative;
      z-index: 1;
      overflow-x: clip;
    }
    .vignette {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      background:
        radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, var(--bg) 100%),
        radial-gradient(ellipse 120% 80% at 50% 110%, color-mix(in srgb, var(--violet) 12%, transparent), transparent 60%);
      opacity: 0.85;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  // Instantiate global services early so theme + language apply before first paint.
  protected readonly theme = inject(ThemeService);
  protected readonly t = inject(LanguageService).t;
}
