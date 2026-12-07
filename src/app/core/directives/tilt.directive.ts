import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { AnimationService } from '../services/animation.service';

/**
 * 3D perspective tilt that follows the pointer.
 * Also exposes `--mx` / `--my` (0–100%) for glare / spotlight effects in CSS.
 */
@Directive({ selector: '[appTilt]' })
export class TiltDirective {
  readonly max = input(10, { alias: 'appTilt', transform: (v: unknown) => Number(v) || 10 });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const animation = inject(AnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!animation.finePointer() || animation.reducedMotion()) return;
      const { gsap } = animation;
      gsap.set(el, { transformPerspective: 1100, transformStyle: 'preserve-3d' });
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3.out' });

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * this.max() * 2);
        rx(-(py - 0.5) * this.max() * 2);
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
      };
      const leave = () => {
        rx(0);
        ry(0);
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
