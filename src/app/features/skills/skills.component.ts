import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { LanguageService } from '../../core/services/language.service';
import { SKILL_GROUPS, TECH_MARQUEE } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  imports: [LucideAngularModule, RevealDirective, TiltDirective],
  template: `
    <section class="section skills" id="skills" aria-labelledby="skills-title">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow"><span class="num">03</span> {{ t().skills.eyebrow }}</span>
          <h2 id="skills-title" class="section-title">{{ t().skills.title }}</h2>
          <p class="section-lead">{{ t().skills.lead }}</p>
        </div>
      </div>

      <div class="marquee" aria-hidden="true">
        <div class="marquee__track">
          @for (n of [0, 1]; track n) {
            @for (tech of marquee; track tech) {
              <span>{{ tech }}</span><i>✦</i>
            }
          }
        </div>
      </div>

      <div class="container">
        <ul class="bento" appReveal="stagger">
          @for (group of groups; track group.key; let i = $index) {
            <li class="tile glass" [class]="'tile glass tile--' + group.key" appTilt="7">
              <span class="tile__spot" aria-hidden="true"></span>
              <div class="tile__top">
                <span class="tile__icon" aria-hidden="true">
                  <lucide-icon [img]="group.icon" [size]="22" />
                </span>
                <span class="tile__count">{{ group.skills.length < 10 ? '0' : '' }}{{ group.skills.length }}</span>
              </div>
              <h3 class="tile__title">{{ t().skills.groups[group.key] }}</h3>
              <ul class="tile__skills">
                @for (skill of group.skills; track skill; let j = $index) {
                  <li class="skill" [style.--d]="j">
                    <span class="skill__mark" aria-hidden="true">{{ initials(skill) }}</span>
                    {{ skill }}
                  </li>
                }
              </ul>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  readonly t = inject(LanguageService).t;
  readonly groups = SKILL_GROUPS;
  readonly marquee = TECH_MARQUEE;

  /** Short monogram used as an animated "icon" for each technology. */
  initials(name: string): string {
    const special: Record<string, string> = {
      'React.js': 'Re',
      'Node.js': 'No',
      'Redux Toolkit': 'RTK',
      'Angular Material': 'AM',
      'REST API': '{ }',
      TypeScript: 'TS',
      JavaScript: 'JS',
      HTML5: '5',
      CSS3: '3',
      NestJS: 'Ne',
      GitHub: 'GH',
      GitLab: 'GL',
      MySQL: 'My',
      SQLite: 'SQ',
    };
    return special[name] ?? name.slice(0, 2);
  }
}
