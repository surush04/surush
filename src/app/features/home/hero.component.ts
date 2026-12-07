import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  untracked,
  viewChild,
} from '@angular/core';
import { ArrowDown, ArrowRight, Briefcase, LucideAngularModule, MapPin, Send } from 'lucide-angular';
import { MagneticDirective } from '../../core/directives/magnetic.directive';
import { AnimationService } from '../../core/services/animation.service';
import { LanguageService } from '../../core/services/language.service';
import { PROFILE } from '../../data/portfolio.data';
import { PortraitComponent } from '../../shared/components/portrait/portrait.component';

@Component({
  selector: 'app-hero',
  imports: [LucideAngularModule, MagneticDirective, PortraitComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly animation = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  readonly t = inject(LanguageService).t;

  readonly first = 'SURUSHI'.split('');
  readonly last = 'QALANDAR'.split('');
  readonly profile = PROFILE;
  readonly icons = { ArrowRight, ArrowDown, Send, MapPin, Briefcase };

  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private ctx?: gsap.Context;
  private introPlayed = false;

  constructor() {
    afterNextRender(() => {
      if (this.animation.reducedMotion()) return;
      this.ctx = this.animation.gsap.context(() => this.prepare(), this.root().nativeElement);
    });

    effect(() => {
      if (!this.animation.loaded()) return;
      untracked(() => this.intro());
    });

    this.destroyRef.onDestroy(() => this.ctx?.revert());
  }

  scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.animation.scrollTo(id);
  }

  /** Hide everything that the intro will reveal (behind the loader). */
  private prepare(): void {
    const { gsap } = this.animation;
    gsap.set('.char', { yPercent: 115 });
    gsap.set('[data-intro]', { y: 30, opacity: 0 });
    gsap.set('.portrait-wrap', { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set('.portrait-wrap .portrait-inner', { scale: 1.25 });
    gsap.set('.float', { opacity: 0, scale: 0.6 });
    gsap.set('.orbit, .halo', { opacity: 0, scale: 0.8 });
  }

  private intro(): void {
    if (this.introPlayed || this.animation.reducedMotion() || !this.ctx) return;
    this.introPlayed = true;
    const { gsap } = this.animation;

    this.ctx.add(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to('.char', { yPercent: 0, duration: 1.3, stagger: 0.035 }, 0.1)
        .to('[data-intro]', { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, clearProps: 'transform' }, 0.35)
        .to('.portrait-wrap', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0)
        .to('.portrait-wrap .portrait-inner', { scale: 1, duration: 2, ease: 'expo.out' }, 0.3)
        .to('.orbit, .halo', { opacity: 1, scale: 1, duration: 1.8 }, 0.5)
        .to('.float', { opacity: 1, scale: 1, duration: 1.2, stagger: 0.12, ease: 'back.out(1.7)' }, 0.9)
        .add(() => this.enableParallax());
    });
  }

  private enableParallax(): void {
    const { gsap } = this.animation;
    const root = this.root().nativeElement;

    this.ctx?.add(() => {
      // Scroll parallax: portrait drifts slower than the page, text slightly faster.
      gsap.to('.visual', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.copy', {
        yPercent: -8,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    if (!this.animation.finePointer()) return;

    // Pointer parallax for layered elements (data-depth)
    const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({
      depth: Number(el.dataset['depth']),
      x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3.out' }),
    }));
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      for (const l of layers) {
        l.x(nx * l.depth * 60);
        l.y(ny * l.depth * 60);
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    this.destroyRef.onDestroy(() => window.removeEventListener('pointermove', move));
  }
}
