import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { OrganicMaskDirective, ParallaxDirective } from '../core/animations/media.directives';
import { ULTRASOUND_EXAMS } from '../core/data/site-content';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

/**
 * Ultrassonografia e exames. Lista de exames só com dados confirmados.
 * O profissional responsável só aparece com a área autorizada (RQE) — hoje, nenhum.
 */
@Component({
  selector: 'app-ultrasound',
  imports: [NgOptimizedImage, RevealDirective, SplitTextDirective, OrganicMaskDirective, ParallaxDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section us" id="exames" data-thread="right" aria-labelledby="exames-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <div class="container us__grid">
        <div class="us__media">
          <span class="us__halo" aria-hidden="true" appParallax="12"></span>
          <figure class="us__photo" appOrganicMask maskOrigin="50% 40%">
            <img ngSrc="/clinica/consultorio.webp" alt="Consultório da clínica, com maca, bancada e nichos de madeira em arco"
              width="395" height="657" sizes="(min-width: 1024px) 380px, 70vw" />
          </figure>
        </div>
        <div class="us__text">
          <h2 id="exames-title" class="h2" appSplitText>Ultrassonografia <em>na clínica</em></h2>
          <p class="lead" appReveal>
            Os exames de ultrassonografia são realizados aqui mesmo, em um ambiente calmo e acolhedor.
            Consulte pelo WhatsApp os exames disponíveis e as orientações de preparo.
          </p>
          @if (exams.length) {
            <ul class="us__list" role="list" appReveal="children">
              @for (e of exams; track e) {
                <li>{{ e }}</li>
              }
            </ul>
          }
          <div appReveal>
            <app-whatsapp-button [context]="{ kind: 'ultrasound' }" label="Consultar exames" place="ultrassonografia" />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .us { overflow: clip; }
    .us__grid { display: grid; gap: var(--space-xl); align-items: center; }
    @media (min-width: 1024px) { .us__grid { grid-template-columns: 0.9fr 1.1fr; } }
    .us__media { position: relative; justify-self: center; width: min(100%, 420px); }
    .us__halo {
      position: absolute;
      inset: 8% -18% -6% -14%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(208, 195, 150, 0.55), rgba(208, 195, 150, 0) 68%);
    }
    .us__photo {
      position: relative;
      margin: 0;
      aspect-ratio: 395 / 600;
      overflow: hidden;
      border-radius: var(--radius-arch);
      box-shadow: var(--shadow-lift);
    }
    .us__photo img { width: 100%; height: 100%; object-fit: cover; }
    .us__text { display: grid; gap: var(--space-m); justify-items: start; }
    .us__text em { color: var(--color-sage-deep); }
    .us__list { display: flex; flex-wrap: wrap; gap: 10px; }
    .us__list li {
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--color-white);
      box-shadow: inset 0 0 0 1px var(--color-line);
      font-weight: 600;
    }
  `,
})
export class UltrasoundSection {
  protected readonly exams = ULTRASOUND_EXAMS;
}
