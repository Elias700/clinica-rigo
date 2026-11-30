import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { ImageMaskDirective } from '../core/animations/media.directives';
import { MagneticDirective } from '../core/animations/interaction.directives';
import { TEAM } from '../core/data/team';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

const FINAL_IDS = ['mirtes-castro', 'adrielle-cury'];

/** CTA final. O fio do cuidado termina aqui, num laço em volta do botão. */
@Component({
  selector: 'app-final-cta',
  imports: [NgOptimizedImage, RevealDirective, SplitTextDirective, ImageMaskDirective, MagneticDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--dark final" id="contato" data-fab-hide aria-labelledby="final-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <div class="container final__grid">
        <div class="final__text">
          <h2 id="final-title" class="final__title" appSplitText>Estamos aqui para cuidar de você e <em>de quem você ama.</em></h2>
          <p class="lead final__lead" appReveal>Agende sua consulta pelo WhatsApp. A nossa equipe responde e ajuda a encontrar o melhor horário.</p>
          <div class="final__cta" appReveal data-thread="end">
            <span appMagnetic="22" class="final__magnet">
              <app-whatsapp-button place="cta-final" label="Agendar pelo WhatsApp" variant="light" size="lg" />
            </span>
          </div>
        </div>
        <div class="final__art">
          @for (p of photos; track p.src; let i = $index) {
            <figure class="final__arch final__arch--{{ i + 1 }}" appImageMask [maskDelay]="i * 0.12">
              <img [ngSrc]="p.src" [alt]="p.alt" width="640" height="800" sizes="(min-width: 1024px) 260px, 40vw" />
            </figure>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .final { overflow: clip; }
    .final__grid { display: grid; gap: var(--space-xl); align-items: center; }
    @media (min-width: 1024px) { .final__grid { grid-template-columns: 1.25fr 1fr; } }
    .final__text { display: grid; gap: var(--space-m); justify-items: start; }
    .final__title {
      max-width: 15ch;
      font-family: var(--font-display);
      font-size: clamp(2.5rem, 1.4rem + 4.4vw, 5.5rem);
      font-weight: 340;
      line-height: 1.04;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .final__title em { font-style: italic; color: var(--color-gold); }
    .final__lead { max-width: 40ch; opacity: 0.94; }
    .final__cta { margin-top: var(--space-s); padding: 28px 36px; margin-left: -36px; }
    .final__magnet { display: inline-block; }
    @media (max-width: 1023px) { .final__cta { margin-left: 0; padding: 0; } }
    .final__art { position: relative; display: flex; gap: var(--space-s); justify-content: center; align-items: flex-end; }
    .final__arch {
      margin: 0;
      width: min(44%, 260px);
      aspect-ratio: 4 / 5.4;
      overflow: hidden;
      border-radius: var(--radius-arch);
      background: radial-gradient(120% 80% at 50% 100%, var(--color-sage) 0%, #6f8379 80%);
    }
    .final__arch--2 { margin-bottom: var(--space-l); background: radial-gradient(120% 80% at 50% 100%, var(--color-gold) 0%, #8f8a6c 85%); }
    .final__arch img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0%; }
  `,
})
export class FinalCtaSection {
  protected readonly photos = FINAL_IDS
    .map((id) => TEAM.find((m) => m.id === id && m.enabled && m.photo))
    .filter((m) => !!m)
    .map((m) => ({ src: m.photo as string, alt: m.photoAlt }));
}
