import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { CLINIC } from '../core/data/site-content';
import { ADDRESS, MAPS_URL } from '../core/data/location';
import { ACTIVE_TEAM } from '../core/data/team';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { AvatarStackComponent } from '../shared/avatar-stack.component';
import { ContactFormComponent } from '../shared/contact-form.component';
import { IconComponent } from '../shared/icon.component';

/** "Prefere que a gente entre em contato?": canais à esquerda, formulário em etapas à direita. */
@Component({
  selector: 'app-contact',
  imports: [RevealDirective, SplitTextDirective, WhatsappButtonComponent, AvatarStackComponent, ContactFormComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--cream ct" id="fale-conosco" data-thread="right" aria-labelledby="ct-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <span class="blob blob--gold ct__blob" aria-hidden="true"></span>
      <div class="container ct__grid">
        <div class="ct__intro">
          <h2 id="ct-title" class="h2" appSplitText>Prefere que a gente <em>entre em contato?</em></h2>
          <p class="lead" appReveal>
            Deixe seus dados em três passos rápidos. A nossa equipe retorna para combinar o melhor dia e horário.
          </p>

          <ul class="ct__channels" role="list" appReveal="children">
            <li>
              <span class="ct__icon"><app-icon name="message" [size]="22" /></span>
              <span><strong>WhatsApp</strong><span>Resposta da equipe pelo WhatsApp.</span></span>
            </li>
            <li>
              <span class="ct__icon"><app-icon name="pin" [size]="22" /></span>
              <span>
                <strong>Endereço</strong>
                <a [href]="mapsUrl" target="_blank" rel="noopener" aria-label="Ver no Google Maps (abre em nova aba)">
                  @if (address.street) { {{ address.street }}, }{{ address.area }}
                </a>
              </span>
            </li>
            @if (clinic.openingHours.length) {
              <li>
                <span class="ct__icon"><app-icon name="clock" [size]="22" /></span>
                <span>
                  <strong>Horário</strong>
                  @for (h of clinic.openingHours; track h.days) {
                    <span>{{ h.days }}: {{ h.hours }}</span>
                  }
                </span>
              </li>
            }
          </ul>

          <div class="ct__team" appReveal>
            <app-avatar-stack [members]="team" [size]="42" [max]="7" />
            <span><strong>{{ team.length }} profissionais</strong> trabalhando juntos pela sua saúde</span>
          </div>

          <div class="ct__wa" appReveal>
            <span>Prefere falar agora?</span>
            <app-whatsapp-button place="contato-direto" label="Chamar no WhatsApp" variant="ghost" size="sm" />
          </div>
        </div>

        <div class="ct__form" appReveal>
          <app-contact-form />
        </div>
      </div>
    </section>
  `,
  styles: `
    .ct { overflow-x: clip; }
    .ct__blob { top: 10%; right: -10%; width: min(620px, 80vw); height: min(620px, 80vw); }
    .ct__grid { position: relative; z-index: 1; display: grid; gap: var(--space-xl); align-items: start; }
    @media (min-width: 1024px) { .ct__grid { grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); } .ct__intro { position: sticky; top: calc(var(--header-h) + 2rem); } }
    .ct__intro { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-m); justify-items: start; }
    .ct__intro .lead { max-width: 40ch; color: rgba(46, 58, 52, 0.84); }
    .ct__channels { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
    .ct__channels li { display: grid; grid-template-columns: 48px 1fr; gap: 0.9rem; align-items: center; }
    .ct__channels li > span:last-child { display: grid; gap: 0.1rem; color: rgba(46, 58, 52, 0.84); }
    .ct__channels strong { font-family: var(--font-display); font-size: 1.125rem; font-weight: 450; color: var(--color-ink); }
    .ct__icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--color-white); color: var(--color-sage-deep); box-shadow: var(--shadow-card); }
    .ct__team { display: flex; flex-wrap: wrap; align-items: center; gap: 0.9rem; padding: 1rem 1.25rem; border-radius: 20px; background: var(--color-white); box-shadow: var(--shadow-card); font-size: 0.9688rem; }
    .ct__wa { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; font-weight: 700; }
  `,
})
export class ContactSection {
  protected readonly clinic = CLINIC;
  protected readonly address = ADDRESS;
  protected readonly mapsUrl = MAPS_URL;
  protected readonly team = ACTIVE_TEAM;
}
