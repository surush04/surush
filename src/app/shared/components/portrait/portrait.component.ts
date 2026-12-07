import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { LanguageService } from '../../../core/services/language.service';
import { PROFILE } from '../../../data/portfolio.data';

/**
 * The real photograph, framed per section. If `public/images/surushi.jpg`
 * is missing, a styled monogram placeholder is shown so the layout holds.
 */
@Component({
  selector: 'app-portrait',
  imports: [NgOptimizedImage],
  template: `
    <div class="frame" [class]="'frame frame--' + variant()">
      @if (!failed()) {
        <img
          [ngSrc]="src()"
          fill
          [priority]="priority()"
          [sizes]="sizes()"
          [alt]="t().a11y.portrait"
          (error)="failed.set(true)"
        />
      } @else {
        <div class="placeholder" role="img" [attr.aria-label]="t().a11y.portrait">
          <svg class="silhouette" viewBox="0 0 200 240" aria-hidden="true">
            <defs>
              <linearGradient [attr.id]="'sil-' + variant()" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="currentColor" stop-opacity=".55" />
                <stop offset="1" stop-color="currentColor" stop-opacity=".05" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="82" r="42" [attr.fill]="'url(#sil-' + variant() + ')'" />
            <path d="M18 240c4-62 40-96 82-96s78 34 82 96z" [attr.fill]="'url(#sil-' + variant() + ')'" />
          </svg>
          <span class="mono">SQ</span>
        </div>
      }
      <div class="sheen" aria-hidden="true"></div>
    </div>
  `,
  styleUrl: './portrait.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortraitComponent {
  readonly variant = input<'hero' | 'about' | 'contact' | 'work'>('hero');
  readonly priority = input(false);
  readonly sizes = input('(max-width: 768px) 90vw, 40vw');

  readonly t = inject(LanguageService).t;
  readonly photo = PROFILE.photo;
  readonly photoAbout = PROFILE.photoAbout;
  readonly src = computed(() =>
    this.variant() === 'about' ? PROFILE.photoAbout : this.variant() === 'work' ? PROFILE.photoWork : PROFILE.photo,
  );
  readonly failed = signal(false);
}
