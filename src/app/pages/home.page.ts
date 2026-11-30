import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CareThreadDirective } from '../core/animations/care-thread.directive';
import { SeoService } from '../core/seo/seo.service';
import { buildJsonLd } from '../core/seo/json-ld';
import { buildFaq } from '../core/data/faq';
import { SITE } from '../core/data/site-content';
import { HeroSection } from '../sections/hero.section';
import { ManifestoSection } from '../sections/manifesto.section';
import { SpecialtiesSection } from '../sections/specialties.section';
import { LifeStagesSection } from '../sections/life-stages.section';
import { TeamSection } from '../sections/team.section';
import { OccupationalSection } from '../sections/occupational.section';
import { UltrasoundSection } from '../sections/ultrasound.section';
import { TestimonialsSection } from '../sections/testimonials.section';
import { LocationSection } from '../sections/location.section';
import { FaqSection } from '../sections/faq.section';
import { FinalCtaSection } from '../sections/final-cta.section';
import { ContactSection } from '../sections/contact.section';

@Component({
  selector: 'app-home',
  imports: [
    CareThreadDirective, HeroSection, ManifestoSection, SpecialtiesSection, LifeStagesSection, TeamSection,
    OccupationalSection, UltrasoundSection, TestimonialsSection, LocationSection, ContactSection, FaqSection, FinalCtaSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Abaixo do hero: as seções vêm prontas no HTML (SEO, sem JS) e só hidratam ao entrar na tela. -->
    <main id="conteudo" class="home" appCareThread tabindex="-1">
      <app-hero />
      @defer (hydrate on viewport) { <app-manifesto /> }
      @defer (hydrate on viewport) { <app-specialties /> }
      @defer (hydrate on viewport) { <app-life-stages /> }
      @defer (hydrate on viewport) { <app-team /> }
      @defer (hydrate on viewport) { <app-occupational /> }
      @defer (hydrate on viewport) { <app-ultrasound /> }
      @defer (hydrate on viewport) { <app-testimonials /> }
      @defer (hydrate on viewport) { <app-location /> }
      @defer (hydrate on viewport) { <app-contact /> }
      @defer (hydrate on viewport) { <app-faq /> }
      @defer (hydrate on viewport) { <app-final-cta /> }
    </main>
  `,
  styles: `.home { position: relative; display: block; outline: none; }`,
})
export class HomePage {
  constructor() {
    const seo = inject(SeoService);
    seo.apply({
      title: `${SITE.name} | Clínica Médica em Piatã, Salvador`,
      description:
        'Clínica em Piatã, Salvador, com atendimento humanizado: equipe médica, ultrassonografia, medicina do trabalho e nutrição para a família. Agende pelo WhatsApp.',
      path: '/',
    });
    seo.setJsonLd('site', buildJsonLd(buildFaq(), (p) => seo.abs(p)));
  }
}
