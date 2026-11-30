import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { ImageMaskDirective } from '../core/animations/media.directives';
import { CLINIC, SITE } from '../core/data/site-content';
import { VISIBLE_SPECIALTIES } from '../core/data/specialties';
import { ACTIVE_TEAM, fullName } from '../core/data/team';
import { ContactService } from '../core/contact/contact.service';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

/** Localização + formulário opcional. Dados ausentes ficam ocultos (nunca "TODO" na tela). */
@Component({
  selector: 'app-location',
  imports: [NgOptimizedImage, ReactiveFormsModule, RouterLink, RevealDirective, SplitTextDirective, ImageMaskDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './location.section.html',
  styleUrl: './location.section.scss',
})
export class LocationSection {
  private readonly contact = inject(ContactService);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly clinic = CLINIC;
  protected readonly usesWhatsapp = this.contact.usesWhatsapp;
  protected readonly interests = [
    ...VISIBLE_SPECIALTIES.map((s) => s.name),
    ...ACTIVE_TEAM.map((m) => fullName(m)),
  ];

  private readonly query = [CLINIC.streetAddress, CLINIC.neighborhood, CLINIC.city, CLINIC.state, CLINIC.postalCode]
    .filter(Boolean).join(', ');
  protected readonly hasAddress = Boolean(CLINIC.streetAddress);
  protected readonly mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${SITE.name}, ${this.query}`)}`;
  protected readonly wazeUrl = CLINIC.geo
    ? `https://waze.com/ul?ll=${CLINIC.geo.lat},${CLINIC.geo.lng}&navigate=yes`
    : `https://waze.com/ul?q=${encodeURIComponent(this.query)}&navigate=yes`;
  protected readonly mapEmbed: SafeResourceUrl | null = this.hasAddress
    ? inject(DomSanitizer).bypassSecurityTrustResourceUrl(`https://www.google.com/maps?q=${encodeURIComponent(this.query)}&output=embed`)
    : null;

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{10,20}$/)]],
    interest: [''],
    period: [''],
    consent: [false, Validators.requiredTrue],
  });
  protected readonly status = signal<'idle' | 'sending' | 'ok' | 'whatsapp' | 'error'>('idle');
  protected readonly submitted = signal(false);

  protected invalid(name: 'name' | 'phone' | 'consent'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    const { name, phone, interest, period } = this.form.getRawValue();
    const res = await this.contact.send({ name, phone, interest, period });
    if (!res.ok) {
      this.status.set('error');
      return;
    }
    if (res.via === 'whatsapp' && res.url) {
      window.open(res.url, '_blank', 'noopener');
      this.status.set('whatsapp');
    } else {
      this.status.set('ok');
      this.form.reset();
      this.submitted.set(false);
    }
  }
}
