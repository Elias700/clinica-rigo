import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { MagneticDirective } from '../core/animations/interaction.directives';
import { OCCUPATIONAL_SERVICES } from '../core/data/site-content';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

/** Medicina do trabalho (para empresas). Serviços só os confirmados; sem preços. */
@Component({
  selector: 'app-occupational',
  imports: [RevealDirective, SplitTextDirective, MagneticDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--dark occ" id="empresas" data-thread="left" aria-labelledby="empresas-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <div class="occ__orb" aria-hidden="true"></div>
      <div class="container occ__grid">
        <div class="occ__main">
          <h2 id="empresas-title" class="h2" appSplitText>Saúde de quem faz a sua empresa <em>acontecer</em></h2>
          <span class="occ__rule" appReveal="line" aria-hidden="true"></span>
          <p class="lead occ__text" appReveal>
            A clínica oferece medicina do trabalho para empresas de Piatã e região. Fale com a nossa equipe para
            conhecer os serviços de saúde ocupacional e organizar o atendimento dos seus colaboradores.
          </p>
          <div class="occ__cta" appReveal>
            <span appMagnetic class="occ__magnet">
              <app-whatsapp-button
                [context]="{ kind: 'companies' }"
                label="Atendimento para empresas"
                place="empresas"
                variant="light"
                size="lg"
              />
            </span>
          </div>
        </div>

        @if (services.length) {
          <ul class="occ__list" role="list" appReveal="children">
            @for (s of services; track s) {
              <li>{{ s }}</li>
            }
          </ul>
        }
      </div>
    </section>
  `,
  styles: `
    .occ { overflow: clip; }
    .occ__orb {
      position: absolute;
      right: -12vw;
      top: 50%;
      width: min(56vw, 720px);
      aspect-ratio: 1;
      translate: 0 -50%;
      border-radius: 50%;
      border: 1.5px solid rgba(208, 195, 150, 0.35);
      box-shadow: inset 0 0 0 clamp(30px, 5vw, 80px) rgba(146, 164, 155, 0.08);
      pointer-events: none;
    }
    .occ__grid { position: relative; display: grid; gap: var(--space-xl); align-items: center; }
    @media (min-width: 1024px) { .occ__grid { grid-template-columns: 1.3fr 1fr; } }
    .occ__main { display: grid; gap: var(--space-m); justify-items: start; }
    .occ__main .h2 { max-width: 16ch; }
    .occ__main em { color: var(--color-gold); }
    .occ__rule { display: block; width: 120px; height: 1.5px; background: var(--color-gold); }
    .occ__text { max-width: 46ch; opacity: 0.94; }
    .occ__cta { margin-top: var(--space-s); }
    .occ__magnet { display: inline-block; }
    .occ__list { display: grid; gap: 0; border-top: 1px solid rgba(245, 242, 230, 0.18); }
    .occ__list li {
      padding: 18px 0;
      border-bottom: 1px solid rgba(245, 242, 230, 0.18);
      font-family: var(--font-display);
      font-size: var(--fs-h3);
      font-weight: 340;
    }
  `,
})
export class OccupationalSection {
  protected readonly services = OCCUPATIONAL_SERVICES;
}
