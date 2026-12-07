import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { PortraitComponent } from '../../shared/components/portrait/portrait.component';
import { LanguageService } from '../../core/services/language.service';
import { EDUCATION } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  imports: [LucideAngularModule, RevealDirective, TiltDirective, PortraitComponent],
  template: `
    <section class="section education" id="education" aria-labelledby="education-title">
      <div class="container edu">
        <div class="edu__aside">
          <div class="section-head edu__head" appReveal>
            <span class="eyebrow"><span class="num">05</span> {{ t().education.eyebrow }}</span>
            <h2 id="education-title" class="section-title">{{ t().education.title }}</h2>
          </div>

          <figure class="shot" appReveal="scale">
            <div class="shot__photo" appTilt="5">
              <app-portrait variant="work" sizes="(max-width: 900px) 90vw, 36vw" />
            </div>
            <figcaption class="shot__chip glass">
              <i aria-hidden="true"></i>
              {{ t().about.portraitBadge }}
            </figcaption>
          </figure>
        </div>

        <ol class="vt">
          @for (item of items; track item.key; let i = $index) {
            @let tr = t().education.items[item.key];
            <li class="vt__item" appReveal="right" [revealDelay]="i * 0.08">
              <span class="vt__icon" aria-hidden="true">
                <lucide-icon [img]="item.icon" [size]="22" />
              </span>
              <div class="vt__card glass">
                <span class="vt__tag">{{ tr.tag }}</span>
                <h3 class="vt__title">{{ tr.title }}</h3>
                <p class="vt__sub">{{ tr.subtitle }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .edu {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      gap: clamp(40px, 6vw, 96px);
      align-items: start;
    }
    .edu__aside {
      position: sticky;
      top: calc(var(--nav-h) + 40px);
    }
    .edu__head {
      margin-bottom: 36px;
    }
    .shot {
      position: relative;
      margin: 0;
      &::before {
        content: '';
        position: absolute;
        inset: 10% -6% -8% 8%;
        background:
          radial-gradient(closest-side, var(--glow-blue), transparent),
          radial-gradient(closest-side at 80% 80%, var(--glow-violet), transparent);
        filter: blur(40px);
        z-index: -1;
      }
    }
    .shot__photo {
      position: relative;
      aspect-ratio: 5 / 4;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow);
      outline: 1px solid var(--border-strong);
      outline-offset: -1px;
    }
    .shot__chip {
      position: absolute;
      left: -18px;
      bottom: 28px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      animation: chip-float 6s ease-in-out infinite;
      i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #3ddc97;
        box-shadow: 0 0 10px #3ddc97;
      }
    }
    @keyframes chip-float {
      50% {
        translate: 0 -10px;
      }
    }
    .vt {
      position: relative;
      display: grid;
      gap: 22px;

      &::before {
        content: '';
        position: absolute;
        left: 27px;
        top: 28px;
        bottom: 28px;
        width: 1px;
        background: linear-gradient(var(--blue), var(--violet), transparent);
      }
    }
    .vt__item {
      position: relative;
      display: grid;
      grid-template-columns: 56px 1fr;
      gap: 22px;
      align-items: start;

      &:hover .vt__icon {
        transform: rotate(-10deg) scale(1.08);
        box-shadow: 0 0 0 8px color-mix(in srgb, var(--blue) 14%, transparent), 0 16px 34px -12px var(--glow-violet);
      }
      &:hover .vt__card {
        border-color: color-mix(in srgb, var(--blue) 45%, transparent);
        transform: translateX(6px);
      }
    }
    .vt__icon {
      position: relative;
      z-index: 1;
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border-radius: 18px;
      background: var(--grad);
      color: #fff;
      box-shadow: 0 0 0 6px var(--bg);
      transition:
        transform 0.6s var(--ease-out),
        box-shadow 0.6s;
    }
    .vt__card {
      padding: 24px 28px;
      border-radius: var(--radius);
      transition:
        border-color 0.4s,
        transform 0.6s var(--ease-out);
    }
    .vt__tag {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--blue);
    }
    .vt__title {
      margin-top: 8px;
      font-family: var(--font-display);
      font-weight: 600;
      font-size: clamp(18px, 2vw, 24px);
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
    .vt__sub {
      margin-top: 6px;
      color: var(--muted);
    }
    @media (max-width: 900px) {
      .edu {
        grid-template-columns: 1fr;
      }
      .edu__aside {
        position: static;
      }
      .shot__photo {
        aspect-ratio: 4 / 5;
      }
      .shot__chip {
        left: 12px;
      }
    }
    @media (max-width: 520px) {
      .vt__item {
        grid-template-columns: 44px 1fr;
        gap: 14px;
      }
      .vt__icon {
        width: 44px;
        height: 44px;
        border-radius: 14px;
      }
      .vt::before {
        left: 21px;
      }
      .vt__card {
        padding: 20px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationComponent {
  readonly t = inject(LanguageService).t;
  readonly items = EDUCATION;
}
