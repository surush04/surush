import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Check, Copy, LucideAngularModule, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-angular';
import { MagneticDirective } from '../../core/directives/magnetic.directive';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { LanguageService } from '../../core/services/language.service';
import { PROFILE } from '../../data/portfolio.data';
import { PortraitComponent } from '../../shared/components/portrait/portrait.component';

/** Stricter than Validators.email: requires a dot-separated domain (name@domain.tld). */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, LucideAngularModule, MagneticDirective, RevealDirective, PortraitComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  readonly t = inject(LanguageService).t;
  readonly profile = PROFILE;
  readonly icons = { Mail, Phone, Send, Copy, Check, MapPin, MessageCircle };

  readonly copyState = signal<'idle' | 'copied' | 'failed'>('idle');
  readonly composed = signal(false);
  readonly channel = signal<'telegram' | 'whatsapp'>('telegram');
  private copyTimer?: ReturnType<typeof setTimeout>;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    // Optional — but when filled in it must be a valid address.
    email: ['', [Validators.email, Validators.pattern(EMAIL_PATTERN)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copyState.set('copied');
    } catch {
      this.copyState.set('failed');
    }
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copyState.set('idle'), 2200);
  }

  showError(control: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  errorFor(control: 'name' | 'email' | 'message'): string {
    const e = this.t().contact.form.errors;
    const errors = this.form.controls[control].errors ?? {};
    switch (control) {
      case 'name':
        return errors['required'] ? e.nameRequired : e.nameShort;
      case 'email':
        return e.emailInvalid;
      case 'message':
        return errors['required'] ? e.messageRequired : e.messageShort;
    }
  }

  /**
   * No backend is configured, so the message is handed to the visitor's own
   * Telegram or WhatsApp app, pre-filled and addressed to Surushi. It is only
   * sent when the visitor presses Send there — the page never claims otherwise.
   */
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, email, message } = this.form.getRawValue();
    const lines = [message.trim(), '', `— ${name.trim()}`];
    if (email.trim()) lines.push(email.trim());
    const text = lines.join('\n');
    const encoded = encodeURIComponent(text);

    const url =
      this.channel() === 'whatsapp'
        ? `${this.profile.whatsappUrl}?text=${encoded}`
        : `${this.profile.telegramUrl}?text=${encoded}`;

    // Backup: if the app ignores the pre-filled text, the visitor can paste it.
    navigator.clipboard?.writeText(text).catch(() => {});

    window.open(url, '_blank', 'noopener');
    this.composed.set(true);
  }
}
