import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { buildFaq } from '../core/data/faq';

/**
 * FAQ em <details> nativo: acessível por teclado e leitor de tela,
 * com as respostas no HTML mesmo fechadas (SEO + FAQPage).
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section faq" id="duvidas" data-thread="right" aria-labelledby="duvidas-title">
      <span class="thread-divider" appReveal="grow" aria-hidden="true"></span>
      <div class="container faq__grid">
        <h2 id="duvidas-title" class="h2" appSplitText>Dúvidas <em>frequentes</em></h2>
        <div class="faq__list" appReveal="children" [revealStagger]="0.05">
          @for (f of items; track f.q; let i = $index) {
            <details class="qa" [attr.name]="'faq'">
              <summary class="qa__q">
                <span>{{ f.q }}</span>
                <span class="qa__icon" aria-hidden="true"></span>
              </summary>
              <div class="qa__a"><p>{{ f.a }}</p></div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .faq__grid { display: grid; gap: var(--space-l); }
    @media (min-width: 1024px) { .faq__grid { grid-template-columns: 0.8fr 1.2fr; align-items: start; } .faq__grid .h2 { position: sticky; top: calc(var(--header-h) + 32px); } }
    .faq__grid .h2 em { color: var(--color-sage-deep); }
    .faq__list { border-top: 1px solid var(--color-line); }
    .qa { border-bottom: 1px solid var(--color-line); interpolate-size: allow-keywords; }
    .qa::details-content { block-size: 0; overflow: clip; transition: block-size 0.45s var(--ease-out), content-visibility 0.45s allow-discrete; }
    .qa[open]::details-content { block-size: auto; }
    .qa__q {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      min-height: 64px;
      padding: 18px 0;
      font-family: var(--font-display);
      font-size: clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem);
      font-weight: 420;
      line-height: 1.3;
      cursor: pointer;
      list-style: none;
    }
    .qa__q::-webkit-details-marker { display: none; }
    .qa__q:hover { color: var(--color-sage-deep); }
    .qa__icon { position: relative; flex: none; width: 36px; height: 36px; border-radius: 50%; background: var(--color-sage-mist); transition: background-color 0.3s, transform 0.45s var(--ease-out); }
    .qa__icon::before, .qa__icon::after { content: ''; position: absolute; left: 50%; top: 50%; width: 14px; height: 1.5px; background: var(--color-ink); translate: -50% -50%; transition: transform 0.45s var(--ease-out); }
    .qa__icon::after { transform: rotate(90deg); }
    .qa[open] .qa__icon { background: var(--color-gold); transform: rotate(180deg); }
    .qa[open] .qa__icon::after { transform: rotate(0deg); }
    .qa__a { padding: 0 56px 24px 0; }
    .qa__a p { max-width: 62ch; }
  `,
})
export class FaqSection {
  protected readonly items = buildFaq();
}
