import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { AnimationService } from '../../../core/services/animation.service';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-loading-screen',
  template: `
    @if (visible()) {
      <div class="loader" #root role="status" [attr.aria-label]="t().loader.label">
        <div class="loader__panel loader__panel--a"></div>
        <div class="loader__panel loader__panel--b"></div>
        <div class="loader__content" #content>
          <div class="loader__logo" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#477BFF" />
                  <stop offset="1" stop-color="#8B5CF6" />
                </linearGradient>
              </defs>
              <rect x="4" y="4" width="112" height="112" rx="30" pathLength="1" class="loader__stroke" />
            </svg>
            <span>SQ</span>
          </div>
          <div class="loader__meta">
            <span class="loader__name">Surushi Qalandar</span>
            <span class="loader__count">{{ count() }}<small>%</small></span>
          </div>
          <div class="loader__bar"><span #bar></span></div>
        </div>
      </div>
    }
  `,
  styleUrl: './loading-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingScreenComponent {
  private readonly animation = inject(AnimationService);
  private readonly document = inject(DOCUMENT);
  readonly t = inject(LanguageService).t;

  readonly visible = signal(true);
  readonly count = signal(0);

  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  private readonly content = viewChild<ElementRef<HTMLElement>>('content');
  private readonly bar = viewChild<ElementRef<HTMLElement>>('bar');

  constructor() {
    afterNextRender(() => void this.run());
  }

  private async run(): Promise<void> {
    const { gsap } = this.animation;
    const body = this.document.body;
    body.classList.add('is-locked');

    const finish = () => {
      body.classList.remove('is-locked');
      this.visible.set(false);
      this.animation.loaded.set(true);
    };

    if (this.animation.reducedMotion()) {
      await this.waitForFonts(1200);
      this.count.set(100);
      finish();
      return;
    }

    const progress = { v: 0 };
    const counter = gsap.to(progress, {
      v: 90,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        this.count.set(Math.round(progress.v));
        this.bar()?.nativeElement.style.setProperty('transform', `scaleX(${progress.v / 100})`);
      },
    });

    await Promise.all([this.waitForFonts(2500), counter.then()]);

    await gsap
      .to(progress, {
        v: 100,
        duration: 0.35,
        ease: 'power1.out',
        onUpdate: () => {
          this.count.set(Math.round(progress.v));
          this.bar()?.nativeElement.style.setProperty('transform', `scaleX(${progress.v / 100})`);
        },
      })
      .then();

    const root = this.root()?.nativeElement;
    if (!root) return finish();

    // Signal "loaded" slightly before the curtain lifts so the hero intro overlaps it.
    gsap
      .timeline({ onComplete: finish })
      .to(this.content()!.nativeElement, { y: -40, opacity: 0, duration: 0.5, ease: 'power3.in' })
      .add(() => this.animation.loaded.set(true), '+=0.05')
      .to(root.querySelectorAll('.loader__panel'), {
        yPercent: -100,
        duration: 1.05,
        ease: 'expo.inOut',
        stagger: 0.08,
      });
  }

  private waitForFonts(timeout: number): Promise<unknown> {
    const fonts = this.document.fonts?.ready ?? Promise.resolve();
    return Promise.race([fonts, new Promise((r) => setTimeout(r, timeout))]);
  }
}
