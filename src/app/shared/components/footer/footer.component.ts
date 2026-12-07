import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArrowUp, LucideAngularModule } from 'lucide-angular';
import { MagneticDirective } from '../../../core/directives/magnetic.directive';
import { AnimationService } from '../../../core/services/animation.service';
import { LanguageService } from '../../../core/services/language.service';
import { PROFILE } from '../../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  imports: [LucideAngularModule, MagneticDirective],
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <div class="footer__brand">
          <span class="footer__logo">SQ</span>
          <div>
            <p class="footer__name">{{ profile.fullName }}</p>
            <p class="footer__built">{{ t().footer.built }}</p>
          </div>
        </div>

        <ul class="footer__links">
          <li><a [href]="'mailto:' + profile.email">{{ t().contact.email }}</a></li>
          <li><a [href]="profile.telegramUrl" target="_blank" rel="noopener">Telegram</a></li>
          <li><a [href]="profile.phoneHref">{{ t().contact.phone }}</a></li>
        </ul>

        <button type="button" class="footer__top" (click)="toTop()" [attr.aria-label]="t().a11y.backToTop" appMagnetic>
          <lucide-icon [img]="ArrowUp" [size]="20" />
        </button>
      </div>
      <div class="container footer__legal">
        <span>© {{ year }} {{ profile.fullName }}. {{ t().footer.rights }}</span>
        <span class="footer__mono">Angular · Three.js · GSAP</span>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      position: relative;
      z-index: 1;
      border-top: 1px solid var(--border);
      padding-block: 48px 32px;
      background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--bg-2) 70%, transparent));
    }
    .footer__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
      flex-wrap: wrap;
    }
    .footer__brand {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .footer__logo {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: var(--grad);
      color: #fff;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 15px;
    }
    .footer__name {
      font-family: var(--font-display);
      font-weight: 600;
    }
    .footer__built {
      color: var(--muted);
      font-size: 14px;
    }
    .footer__links {
      display: flex;
      gap: 28px;
      flex-wrap: wrap;
      a {
        color: var(--muted);
        font-size: 14px;
        transition: color 0.3s;
        &:hover {
          color: var(--text);
        }
      }
    }
    .footer__top {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 1px solid var(--border-strong);
      transition: background-color 0.3s, border-color 0.3s;
      &:hover {
        background: var(--grad);
        border-color: transparent;
        color: #fff;
      }
    }
    .footer__legal {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      margin-top: 36px;
      padding-top: 24px;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 13px;
    }
    .footer__mono {
      font-family: var(--font-mono);
      font-size: 12px;
      letter-spacing: 0.08em;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly animation = inject(AnimationService);
  readonly t = inject(LanguageService).t;
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();
  readonly ArrowUp = ArrowUp;

  toTop(): void {
    this.animation.scrollTo('home');
  }
}
