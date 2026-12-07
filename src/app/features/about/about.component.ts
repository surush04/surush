import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { Briefcase, Clock, Languages, LucideAngularModule, MapPin } from 'lucide-angular';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { TiltDirective } from '../../core/directives/tilt.directive';
import { AnimationService } from '../../core/services/animation.service';
import { LanguageService } from '../../core/services/language.service';
import { PortraitComponent } from '../../shared/components/portrait/portrait.component';

@Component({
  selector: 'app-about',
  imports: [LucideAngularModule, RevealDirective, TiltDirective, PortraitComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  private readonly animation = inject(AnimationService);
  readonly t = inject(LanguageService).t;
  readonly icons = { MapPin, Clock, Briefcase, Languages };

  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');

  constructor() {
    let ctx: gsap.Context | undefined;
    afterNextRender(() => {
      if (this.animation.reducedMotion()) return;
      const { gsap } = this.animation;
      const root = this.root().nativeElement;
      ctx = gsap.context(() => {
        // Giant background word slides horizontally with scroll
        gsap.fromTo(
          '.ghost',
          { xPercent: 8 },
          { xPercent: -18, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
        // Portrait parallax
        gsap.fromTo(
          '.media__photo',
          { yPercent: 6 },
          { yPercent: -6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
        // Journey progress line
        const vertical = window.matchMedia('(max-width: 900px)').matches;
        gsap.from('.journey__line span', {
          [vertical ? 'scaleY' : 'scaleX']: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.journey', start: 'top 85%', end: 'bottom 60%', scrub: true },
        });
      }, root);
    });
    inject(DestroyRef).onDestroy(() => ctx?.revert());
  }
}
