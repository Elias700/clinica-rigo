import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { WhatsappService } from '../core/contact/whatsapp.service';
import { WhatsappIconComponent } from './whatsapp-button.component';

/**
 * Botão flutuante (AGENTS.md seção 7): aparece depois do hero ([data-fab-after]) e some
 * quando um CTA grande está na tela ([data-fab-hide]), para não cobri-lo.
 */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [WhatsappIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="wa-fab"
      [class.is-visible]="visible()"
      [attr.tabindex]="visible() ? null : -1"
      [attr.aria-hidden]="visible() ? null : 'true'"
      [href]="href"
      target="_blank"
      rel="noopener"
      aria-label="Agendar consulta pelo WhatsApp (abre em nova aba)"
      data-cta="whatsapp-flutuante"
    >
      <span class="wa-fab__label" aria-hidden="true">Agendar consulta</span>
      <span class="wa-fab__icon"><app-whatsapp-icon [size]="28" /></span>
    </a>
  `,
  styles: `
    .wa-fab {
      position: fixed;
      right: calc(16px + env(safe-area-inset-right));
      bottom: calc(20px + env(safe-area-inset-bottom));
      z-index: 90;
      display: flex;
      align-items: center;
      height: 56px;
      border-radius: 999px;
      background: var(--color-sage-deep);
      color: #fff;
      text-decoration: none;
      box-shadow: 0 2px 4px rgba(46, 58, 52, 0.18), 0 10px 24px -10px rgba(46, 58, 52, 0.45);
      opacity: 0;
      visibility: hidden;
      transform: translateY(16px);
      transition: opacity 0.35s var(--ease-out), transform 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out), visibility 0s linear 0.35s;
    }
    .wa-fab.is-visible { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
    .wa-fab__icon { display: grid; place-items: center; width: 56px; height: 56px; flex: none; }
    .wa-fab__label {
      max-width: 0;
      overflow: hidden;
      white-space: nowrap;
      font-weight: 700;
      font-size: 1rem;
      padding-left: 0;
      transition: max-width 0.45s var(--ease-out), padding 0.45s var(--ease-out);
    }
    @media (min-width: 1024px) {
      .wa-fab { right: 28px; bottom: calc(28px + env(safe-area-inset-bottom)); height: 60px; }
      .wa-fab__icon { width: 60px; height: 60px; }
    }
    @media (hover: hover) and (pointer: fine) {
      .wa-fab.is-visible:hover, .wa-fab.is-visible:focus-visible { transform: translateY(-3px); box-shadow: 0 4px 8px rgba(46, 58, 52, 0.2), 0 18px 30px -12px rgba(46, 58, 52, 0.5); }
      .wa-fab:hover .wa-fab__label, .wa-fab:focus-visible .wa-fab__label { max-width: 200px; padding-left: 22px; }
    }
  `,
})
export class WhatsappFabComponent {
  protected readonly href = inject(WhatsappService).link({ kind: 'default' });
  protected readonly visible = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let raf = 0;
      const check = () => {
        raf = 0;
        const vh = window.innerHeight;
        const hero = document.querySelector('[data-fab-after]');
        const pastHero = hero ? hero.getBoundingClientRect().bottom < vh * 0.35 : window.scrollY > vh;
        const covering = Array.from(document.querySelectorAll('[data-fab-hide]')).some((el) => {
          const r = el.getBoundingClientRect();
          return r.top < vh * 0.9 && r.bottom > vh * 0.1;
        });
        this.visible.set(pastHero && !covering);
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
      check();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(raf);
      });
    });
  }
}
