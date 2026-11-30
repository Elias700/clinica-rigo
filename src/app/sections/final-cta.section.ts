import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { MagneticDirective } from '../core/animations/interaction.directives';
import { ImageMaskDirective, ParallaxDirective } from '../core/animations/media.directives';
import { ACTIVE_TEAM, TeamMember, memberById } from '../core/data/team';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { AvatarStackComponent } from '../shared/avatar-stack.component';

/** Retratos da colagem final (troque os ids para mudar). Centro = maior: Dra. Nathalia; à esquerda, Dra. Lara. */
const ART = ['lara-rigno', 'nathalia-rigo', 'tiago-xavier'];

/** CTA final de impacto. O fio do cuidado termina aqui (data-thread="end" no botão). */
@Component({
  selector: 'app-final-cta',
  imports: [RevealDirective, SplitTextDirective, MagneticDirective, ImageMaskDirective, ParallaxDirective, WhatsappButtonComponent, AvatarStackComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--dark grain final" id="contato" data-fab-hide aria-labelledby="final-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <span class="final__ring" aria-hidden="true"></span>
      <div class="container final__grid">
        <div class="final__text">
          <h2 id="final-title" class="final__title" appSplitText>Sua saúde merece <em>atenção de verdade.</em></h2>
          <p class="final__lead" appReveal>
            Agende pelo WhatsApp em poucos cliques. A nossa equipe responde e ajuda a encontrar o melhor dia e horário.
          </p>
          <div class="final__team" appReveal>
            <app-avatar-stack [members]="team" [size]="50" [max]="7" />
            <span><strong>{{ team.length }} profissionais</strong> prontos para cuidar de você</span>
          </div>
          <div class="final__cta" appReveal data-thread="end">
            <span appMagnetic="22" class="final__magnet">
              <app-whatsapp-button place="cta-final" label="Agendar pelo WhatsApp" variant="light" size="lg" />
            </span>
          </div>
        </div>

        <div class="final__art" aria-hidden="true">
          @for (m of art; track m.id; let i = $index) {
            <div class="final__wrap final__wrap--{{ i + 1 }}" [appParallax]="6 + i * 4">
              <figure class="final__arch" appImageMask [maskDelay]="i * 0.12">
                <img [src]="m.photoBase + '-640.webp'" [attr.srcset]="m.photoBase + '-400.webp 400w, ' + m.photoBase + '-640.webp 640w, ' + m.photoBase + '-960.webp 960w, ' + m.photoBase + '-1280.webp 1280w'" sizes="(min-width: 1024px) 18vw, 40vw" alt="" width="640" height="800" loading="lazy" decoding="async" />
              </figure>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .final { overflow: clip; }
    .final__ring {
      position: absolute; left: -16vw; bottom: -30%;
      width: min(70vw, 900px); aspect-ratio: 1; border-radius: 50%;
      border: 1.5px solid rgba(208, 195, 150, 0.2);
      box-shadow: inset 0 0 0 clamp(30px, 6vw, 90px) rgba(146, 164, 155, 0.05);
      pointer-events: none;
    }
    .final__grid { position: relative; z-index: 1; display: grid; gap: var(--space-xl); align-items: center; }
    @media (min-width: 1024px) { .final__grid { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); } }
    .final__text { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-m); justify-items: start; }
    .final__title {
      font-family: var(--font-display);
      font-size: clamp(2.75rem, 1.4rem + 5vw, 6rem);
      font-weight: 360; line-height: 1.02; letter-spacing: -0.025em;
      color: var(--color-bg); max-width: 13ch; text-wrap: balance;
    }
    .final__title em { font-style: italic; font-weight: 320; color: var(--color-gold); }
    .final__lead { max-width: 40ch; font-size: var(--fs-lead); line-height: 1.55; color: rgba(245, 242, 230, 0.86); }
    .final__team { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; color: rgba(245, 242, 230, 0.86); --ring: var(--color-ink); }
    .final__team strong { color: var(--color-bg); }
    .final__cta { margin-top: var(--space-s); }
    .final__magnet { display: inline-block; }

    .final__art { position: relative; min-height: clamp(380px, 30vw + 160px, 560px); }
    .final__wrap { position: absolute; width: 44%; }
    .final__wrap--1 { left: 0; top: 14%; }
    .final__wrap--2 { left: 28%; top: 0; width: 46%; z-index: 2; }
    .final__wrap--3 { right: 0; top: 24%; }
    .final__arch {
      position: relative; margin: 0; aspect-ratio: 4 / 5.4; overflow: hidden;
      border-radius: 999px 999px 28px 28px;
      background: radial-gradient(120% 90% at 50% 100%, #a9b8b0 0%, var(--color-sage-soft) 55%, #dfe5df 100%);
      box-shadow: 0 30px 60px -28px rgba(0, 0, 0, 0.7);
    }
    .final__arch img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0%; }
    @media (max-width: 639px) {
      .final__art { min-height: 300px; }
    }
  `,
})
export class FinalCtaSection {
  protected readonly team = ACTIVE_TEAM;
  protected readonly art = ART.map(memberById).filter((m): m is TeamMember => !!m?.photoBase);
}
