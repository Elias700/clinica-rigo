import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective, TextHighlightDirective } from '../core/animations/interaction.directives';
import { RevealDirective } from '../core/animations/reveal.directive';
import { CLINIC } from '../core/data/site-content';

@Component({
  selector: 'app-manifesto',
  imports: [BgShiftDirective, TextHighlightDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--dark manifesto" appBgShift data-thread="left" aria-labelledby="manifesto-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <div class="container">
        <h2 id="manifesto-title" class="manifesto__text" appTextHighlight>
          Cuidar começa por ouvir. Recebemos cada pessoa com atenção, explicamos cada passo com clareza
          e acompanhamos a sua saúde em <em>todas as fases da vida.</em>
        </h2>

        <div class="manifesto__cols" appReveal="children">
          <div class="pillar">
            <span class="pillar__rule" aria-hidden="true"></span>
            <h3 class="pillar__title">Missão</h3>
            <p>{{ clinic.mission }}</p>
          </div>
          <div class="pillar">
            <span class="pillar__rule" aria-hidden="true"></span>
            <h3 class="pillar__title">Visão</h3>
            <p>{{ clinic.vision }}</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .manifesto { overflow: clip; }
    .manifesto__text {
      max-width: 22ch;
      font-family: var(--font-display);
      font-size: clamp(2rem, 1.2rem + 3.6vw, 4.6rem);
      font-weight: 340;
      line-height: 1.12;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .manifesto__text em { font-style: italic; color: var(--color-gold); }
    .manifesto__cols {
      display: grid;
      gap: var(--space-l);
      margin-top: var(--space-xl);
      margin-left: auto;
      max-width: 860px;
    }
    @media (min-width: 768px) { .manifesto__cols { grid-template-columns: 1fr 1fr; } }
    .pillar { display: grid; gap: 12px; align-content: start; }
    .pillar__rule { width: 56px; height: 1.5px; background: var(--color-gold); }
    .pillar__title {
      font-family: var(--font-display);
      font-size: var(--fs-h3);
      font-weight: 380;
      color: var(--color-sage);
    }
    .pillar p { opacity: 0.92; }
  `,
})
export class ManifestoSection {
  protected readonly clinic = CLINIC;
}
