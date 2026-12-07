import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { AnimationService } from '../services/animation.service';

/** Pulls the element toward the pointer while hovered (desktop only). */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  readonly strength = input(0.35, { alias: 'appMagnetic', transform: (v: unknown) => Number(v) || 0.35 });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const animation = inject(AnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!animation.finePointer() || animation.reducedMotion()) return;
      const { gsap } = animation;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * this.strength());
        yTo((e.clientY - (r.top + r.height / 2)) * this.strength());
      };
      const leave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });
      };

      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      destroyRef.onDestroy(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        gsap.killTweensOf(el);
      });
    });
  }
}
