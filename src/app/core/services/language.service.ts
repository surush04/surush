import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LANGUAGES, TRANSLATIONS } from '../../data/translations';
import type { Lang } from '../../models/portfolio.models';

const STORAGE_KEY = 'sq-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly languages = LANGUAGES;
  readonly lang = signal<Lang>(this.readInitial());
  /** The active dictionary — read it in templates as `t().section.key`. */
  readonly t = computed(() => TRANSLATIONS[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const dict = this.t();
      const info = LANGUAGES.find((l) => l.code === lang)!;

      this.document.documentElement.lang = info.htmlLang;
      this.title.setTitle(dict.meta.title);
      this.meta.updateTag({ name: 'description', content: dict.meta.description });
      this.meta.updateTag({ property: 'og:title', content: dict.meta.title });
      this.meta.updateTag({ property: 'og:description', content: dict.meta.description });
      this.meta.updateTag({ property: 'og:locale', content: info.ogLocale });

      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* ignore */
      }
    });
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  private readInitial(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ru' || saved === 'tj') return saved;
    } catch {
      /* ignore */
    }
    const nav = (navigator.language || 'en').toLowerCase();
    if (nav.startsWith('ru')) return 'ru';
    if (nav.startsWith('tg')) return 'tj';
    return 'en';
  }
}
