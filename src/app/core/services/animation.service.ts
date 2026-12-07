import { Injectable, effect, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageService } from './language.service';

gsap.registerPlugin(ScrollTrigger);

export type RevealMode = 'up' | 'fade' | 'left' | 'right' | 'scale' | 'stagger';

/**
 * Central place for motion: reduced-motion / pointer detection,
 * the "site loaded" signal and reusable scroll-reveal helpers.
 */
@Injectable({ providedIn: 'root' })
export class AnimationService {
  private readonly language = inject(LanguageService);

  readonly reducedMotion = signal(this.query('(prefers-reduced-motion: reduce)'));
  readonly finePointer = signal(this.query('(hover: hover) and (pointer: fine)'));
  readonly isMobile = signal(this.query('(max-width: 768px)'));
  /** Flips to true when the loading screen has finished. */
  readonly loaded = signal(false);

  readonly gsap = gsap;
  readonly ScrollTrigger = ScrollTrigger;

  constructor() {
    this.listen('(prefers-reduced-motion: reduce)', (m) => this.reducedMotion.set(m));
    this.listen('(hover: hover) and (pointer: fine)', (m) => this.finePointer.set(m));
    this.listen('(max-width: 768px)', (m) => this.isMobile.set(m));

    // Translations change text length → section heights change → refresh triggers.
    effect(() => {
      this.language.lang();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
  }

  /** Scroll-triggered entrance. Returns a cleanup function. */
  reveal(el: HTMLElement, mode: RevealMode = 'up', delay = 0): () => void {
    if (this.reducedMotion()) return () => {};

    const targets: Element[] | HTMLElement =
      mode === 'stagger' ? Array.from(el.children) : el;

    const from: gsap.TweenVars = { opacity: 0 };
    switch (mode) {
      case 'up':
      case 'stagger':
        from.y = 48;
        break;
      case 'left':
        from.x = -60;
        break;
      case 'right':
        from.x = 60;
        break;
      case 'scale':
        from.scale = 0.92;
        from.y = 30;
        break;
    }

    const tween = gsap.from(targets, {
      ...from,
      duration: 1.1,
      delay,
      ease: 'expo.out',
      stagger: mode === 'stagger' ? 0.09 : 0,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }

  scrollTo(id: string): void {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: this.reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    // Move focus for keyboard / screen-reader users without jumping again.
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  private query(q: string): boolean {
    return typeof window !== 'undefined' && !!window.matchMedia?.(q).matches;
  }

  private listen(q: string, cb: (matches: boolean) => void): void {
    window.matchMedia?.(q).addEventListener('change', (e) => cb(e.matches));
  }
}
