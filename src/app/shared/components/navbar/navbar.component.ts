import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { LucideAngularModule, Menu, Moon, Sun, X } from 'lucide-angular';
import { MagneticDirective } from '../../../core/directives/magnetic.directive';
import { AnimationService } from '../../../core/services/animation.service';
import { LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';
import { NAV_ITEMS } from '../../../data/portfolio.data';
import type { SectionId } from '../../../models/portfolio.models';

@Component({
  selector: 'app-navbar',
  imports: [LucideAngularModule, MagneticDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'menuOpen.set(false)' },
})
export class NavbarComponent {
  private readonly animation = inject(AnimationService);
  private readonly document = inject(DOCUMENT);
  readonly language = inject(LanguageService);
  readonly theme = inject(ThemeService);
  readonly t = this.language.t;

  readonly items = NAV_ITEMS;
  readonly active = signal<SectionId>('home');
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  readonly icons = { Menu, X, Sun, Moon };

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect(() => {
      this.document.body.classList.toggle('is-locked', this.menuOpen());
    });

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // Active-section detection: whichever section crosses the viewport centre.
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id as SectionId);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const item of this.items) {
        const el = this.document.getElementById(item.id);
        if (el) observer.observe(el);
      }

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        observer.disconnect();
      });
    });
  }

  go(event: Event, id: SectionId): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.animation.scrollTo(id);
    history.replaceState(null, '', `#${id}`);
  }
}
