import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { TESTIMONIALS, TESTIMONIALS_ENABLED } from '../core/data/testimonials';

/** Depoimentos: só aparecem com TESTIMONIALS_ENABLED e textos reais (AGENTS.md 6.3). */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (items.length) {
      <section class="section testi" aria-labelledby="depoimentos-title">
        <div class="container">
          <h2 id="depoimentos-title" class="h2">Quem já passou por aqui</h2>
          <div class="testi__list" appReveal="children">
            @for (t of items; track t.id) {
              <figure class="testi__item">
                <blockquote><p>“{{ t.text }}”</p></blockquote>
                <figcaption>{{ t.author }}</figcaption>
              </figure>
            }
          </div>
        </div>
      </section>
    }
  `,
  styles: `
    .testi__list { display: grid; gap: var(--space-m); margin-top: var(--space-l); grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
    .testi__item { margin: 0; padding: var(--space-m); border-radius: var(--radius-l); background: var(--color-white); box-shadow: var(--shadow-card); }
    blockquote { margin: 0 0 12px; font-family: var(--font-display); font-size: 1.375rem; line-height: 1.4; }
    figcaption { font-weight: 700; }
  `,
})
export class TestimonialsSection {
  protected readonly items = TESTIMONIALS_ENABLED ? TESTIMONIALS.filter((t) => t.enabled) : [];
}
