import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { gsap } from 'gsap';
import { MQ_DESKTOP, ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { LIFE_STAGES, specialtiesForStage } from '../core/data/specialties';

/**
 * "Cuidado em todas as fases da vida".
 * Desktop: pin curto (≤ 130% da tela) em que o fio conecta os 4 momentos (scrub).
 * Celular: linha do tempo vertical, sem pin.
 */
@Component({
  selector: 'app-life-stages',
  imports: [RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './life-stages.section.html',
  styleUrl: './life-stages.section.scss',
})
export class LifeStagesSection {
  protected readonly stages = LIFE_STAGES.map((s) => ({ ...s, items: specialtiesForStage(s.id).map((x) => x.name) }));
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');

  constructor() {
    const anim = inject(ScrollAnimationService);
    let ctx: gsap.Context | undefined;
    afterNextRender(() => {
      anim.whenReady(() => {
        if (!anim.enabled) return;
        const el = this.root().nativeElement;
        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          mm.add(`${MQ_DESKTOP} and (min-height: 640px)`, () => {
            const line = el.querySelector<SVGPathElement>('.stages__line path')!;
            const len = line.getTotalLength();
            const stages = gsap.utils.toArray<HTMLElement>('.stage', el);
            gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
            gsap.set(stages, { opacity: 0.28 });
            gsap.set(el.querySelectorAll('.stage__dot'), { scale: 0.4 });

            const tl = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: { trigger: el, start: 'top top', end: '+=130%', pin: true, scrub: 0.6, anticipatePin: 1 },
            });
            tl.to(line, { strokeDashoffset: 0, duration: stages.length }, 0);
            stages.forEach((s, i) => {
              tl.to(s, { opacity: 1, duration: 0.4, ease: 'out' }, i * 0.9 + 0.05);
              tl.to(s.querySelector('.stage__dot'), { scale: 1, duration: 0.4, ease: 'out' }, i * 0.9 + 0.05);
            });
            // a seção hidrata ao entrar na tela (@defer): o pin muda a altura da página,
            // então os gatilhos abaixo e o fio do cuidado precisam ser recalculados
            if (document.readyState === 'complete') anim.refresh();
          });
          mm.add('(max-width: 1023px), (max-height: 639px)', () => {
            gsap.utils.toArray<HTMLElement>('.stage', el).forEach((s) => {
              gsap.from(s, { opacity: 0, y: 28, duration: 0.7, ease: 'out', clearProps: 'transform', scrollTrigger: { trigger: s, start: 'top 88%', once: true } });
            });
          });
        }, el);
      });
    });
    inject(DestroyRef).onDestroy(() => ctx?.revert());
  }
}
