import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Base das diretivas de animação:
 * - só roda no browser, depois da hidratação (afterNextRender);
 * - não faz nada com prefers-reduced-motion ou se o JS de animação não iniciou (conteúdo segue visível);
 * - tudo criado em setup() fica num gsap.context() e é revertido no destroy (sem vazamentos).
 */
@Directive()
export abstract class AnimDirective {
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly anim = inject(ScrollAnimationService);
  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      this.anim.whenReady(() => {
        if (!this.anim.enabled) return;
        this.ctx = gsap.context(() => this.setup(), this.host);
      });
    });
    inject(DestroyRef).onDestroy(() => this.ctx?.revert());
  }

  protected abstract setup(): void;

  protected isMobile(): boolean {
    return !window.matchMedia('(min-width: 768px)').matches;
  }
}
