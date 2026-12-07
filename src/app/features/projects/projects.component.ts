import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { LanguageService } from '../../core/services/language.service';
import { PROJECTS } from '../../data/portfolio.data';
import { ProjectMockupComponent } from './project-mockup.component';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective, TiltDirective, ProjectMockupComponent],
  template: `
    <section class="section projects" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow"><span class="num">04</span> {{ t().projects.eyebrow }}</span>
          <h2 id="projects-title" class="section-title">{{ t().projects.title }}</h2>
          <p class="section-lead">{{ t().projects.lead }}</p>
        </div>

        <ul class="grid">
          @for (p of projects; track p.key; let i = $index) {
            @let tr = t().projects.items[p.key];
            <li class="item" [class.item--wide]="i === 0" appReveal="scale">
              <article
                class="card"
                appTilt="8"
                data-cursor="•"
                [style.--from]="p.palette.from"
                [style.--to]="p.palette.to"
                [style.--accent]="p.palette.accent"
              >
                <div class="card__visual">
                  <span class="card__beam" aria-hidden="true"></span>
                  <span class="card__name-bg" aria-hidden="true">{{ p.name }}</span>
                  <app-project-mockup [kind]="p.mockup" />
                  <span class="card__glare" aria-hidden="true"></span>
                </div>

                <div class="card__info">
                  <div class="card__meta">
                    <span class="card__num">{{ (i + 1).toString().padStart(2, '0') }}</span>
                    <span class="card__cat">{{ tr.category }}</span>
                  </div>
                  <h3 class="card__title">{{ p.name }}</h3>
                  <p class="card__desc">{{ tr.description }}</p>
                  @if (p.tech.length) {
                    <ul class="card__tech" [attr.aria-label]="t().projects.tech">
                      @for (tech of p.tech; track tech) {
                        <li class="chip">{{ tech }}</li>
                      }
                    </ul>
                  }
                </div>
              </article>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  readonly t = inject(LanguageService).t;
  readonly projects = PROJECTS;
}
