import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { AnimationService } from '../../../core/services/animation.service';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, label, [data-cursor]';

/** Desktop-only cursor follower: a dot + a lagging ring that reacts to interactive elements. */
@Component({
  selector: 'app-custom-cursor',
  template: `
    @if (enabled()) {
      <div class="cursor-ring" #ring [class.is-hover]="hover()" [class.is-down]="down()">
        @if (label()) {
          <span>{{ label() }}</span>
        }
      </div>
      <div class="cursor-dot" #dot></div>
    }
  `,
  styles: `
    .cursor-dot,
    .cursor-ring {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 999;
      pointer-events: none;
      border-radius: 50%;
      will-change: transform;
    }
    .cursor-dot {
      width: 6px;
      height: 6px;
      margin: -3px 0 0 -3px;
      background: var(--blue);
      box-shadow: 0 0 12px var(--blue);
    }
    .cursor-ring {
      width: 38px;
      height: 38px;
      margin: -19px 0 0 -19px;
      border: 1px solid color-mix(in srgb, var(--text) 35%, transparent);
      display: grid;
      place-items: center;
      transition:
        width 0.35s var(--ease-out),
        height 0.35s var(--ease-out),
        margin 0.35s var(--ease-out),
        background-color 0.35s,
        border-color 0.35s;

      &.is-hover {
        width: 70px;
        height: 70px;
        margin: -35px 0 0 -35px;
        border-color: transparent;
        background: color-mix(in srgb, var(--blue) 18%, transparent);
        backdrop-filter: blur(2px);
      }
      &.is-down {
        width: 28px;
        height: 28px;
        margin: -14px 0 0 -14px;
      }
      span {
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--text);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomCursorComponent {
  private readonly animation = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly enabled = signal(false);
  readonly hover = signal(false);
  readonly down = signal(false);
  readonly label = signal('');

  private readonly ring = viewChild<ElementRef<HTMLElement>>('ring');
  private readonly dot = viewChild<ElementRef<HTMLElement>>('dot');

  constructor() {
    afterNextRender(() => {
      if (!this.animation.finePointer() || this.animation.reducedMotion()) return;
      this.enabled.set(true);
    });

    // Bind once the @if block has rendered the elements.
    let bound = false;
    effect(() => {
      const ring = this.ring()?.nativeElement;
      const dot = this.dot()?.nativeElement;
      if (!ring || !dot || bound) return;
      bound = true;
      this.bind(ring, dot);
    });
  }

  private bind(ring: HTMLElement, dot: HTMLElement): void {
    const { gsap } = this.animation;

    gsap.set([ring, dot], { x: -100, y: -100 });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });

    const move = (e: PointerEvent) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE) as HTMLElement | null;
      this.hover.set(!!el);
      this.label.set(el?.dataset['cursor'] ?? '');
    };
    const pressed = () => this.down.set(true);
    const released = () => this.down.set(false);
    const hide = () => gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    const show = () => gsap.to([ring, dot], { opacity: 1, duration: 0.2 });

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerdown', pressed);
    window.addEventListener('pointerup', released);
    document.documentElement.addEventListener('pointerleave', hide);
    document.documentElement.addEventListener('pointerenter', show);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', pressed);
      window.removeEventListener('pointerup', released);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.documentElement.removeEventListener('pointerenter', show);
      gsap.killTweensOf([ring, dot]);
    });
  }
}
