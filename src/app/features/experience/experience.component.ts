import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { ArrowUpRight, Calendar, Check, LucideAngularModule } from 'lucide-angular';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { AnimationService } from '../../core/services/animation.service';
import { LanguageService } from '../../core/services/language.service';
import { EXPERIENCE } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  imports: [LucideAngularModule, RevealDirective, TiltDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  private readonly animation = inject(AnimationService);
  readonly t = inject(LanguageService).t;
  readonly items = EXPERIENCE;
  readonly icons = { Check, Calendar, ArrowUpRight };

  private readonly timeline = viewChild.required<ElementRef<HTMLElement>>('timeline');

  constructor() {
    let ctx: gsap.Context | undefined;
    afterNextRender(() => {
      if (this.animation.reducedMotion()) return;
      const { gsap } = this.animation;
      const el = this.timeline().nativeElement;
      ctx = gsap.context(() => {
        // The glowing progress line fills as you scroll through the timeline.
        gsap.from('.rail__fill', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
        });
        gsap.utils.toArray<HTMLElement>('.entry').forEach((entry) => {
          gsap.from(entry.querySelectorAll('.points li'), {
            x: -16,
            opacity: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: entry, start: 'top 75%', once: true },
          });
          gsap.from(entry.querySelector('.node'), {
            scale: 0,
            duration: 0.8,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: entry, start: 'top 70%', once: true },
          });
        });
      }, el);
    });
    inject(DestroyRef).onDestroy(() => ctx?.revert());
  }
}
