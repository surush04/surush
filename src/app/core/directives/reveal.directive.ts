import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { AnimationService, RevealMode } from '../services/animation.service';

/** `<div appReveal="stagger">` — animates the element (or its children) into view on scroll. */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  readonly appReveal = input<RevealMode | ''>('');
  readonly revealDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const animation = inject(AnimationService);
    let cleanup = () => {};

    afterNextRender(() => {
      cleanup = animation.reveal(el, this.appReveal() || 'up', this.revealDelay());
    });
    inject(DestroyRef).onDestroy(() => cleanup());
  }
}
