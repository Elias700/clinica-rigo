import { Directive, input } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { AnimDirective } from './anim-base';
import { MQ_FINE } from './scroll-animation.service';

/** Botão magnético (clone: initMagneticEffect). Só desktop com mouse. */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective extends AnimDirective {
  readonly appMagnetic = input<number | string>('');

  protected setup(): void {
    const mm = gsap.matchMedia();
    mm.add(`(min-width: 1024px) and ${MQ_FINE}`, () => {
      const el = this.host;
      const strength = Number(this.appMagnetic()) || 18;
      const xTo = gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power4.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power4.out' });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width - 0.5) * strength);
        yTo(((e.clientY - r.top) / r.height - 0.5) * strength);
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 1.4, ease: 'elastic.out(1, 0.35)' });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        gsap.set(el, { clearProps: 'transform' });
      };
    });
  }
}

/** Palavras que acendem com a rolagem (manifesto). */
@Directive({ selector: '[appTextHighlight]' })
export class TextHighlightDirective extends AnimDirective {
  readonly highlightFrom = input(0.2);

  protected setup(): void {
    const split = SplitText.create(this.host, { type: 'words', wordsClass: 'hl-word' });
    gsap.fromTo(split.words, { opacity: this.highlightFrom() }, {
      opacity: 1,
      ease: 'none',
      stagger: 0.12,
      scrollTrigger: { trigger: this.host, start: 'top 82%', end: 'bottom 55%', scrub: 0.6 },
    });
  }
}

/** Transição suave de cor de fundo ao entrar na seção (clone: initThemeChange). */
@Directive({ selector: '[appBgShift]' })
export class BgShiftDirective extends AnimDirective {
  readonly bgFrom = input('#F5F2E6');
  readonly bgTo = input('#2E3A34');
  readonly colorFrom = input('#2E3A34');
  readonly colorTo = input('#F5F2E6');

  protected setup(): void {
    // acontece uma vez ao entrar (não reverte), para a seção nunca ficar "clara" depois de vista
    gsap.fromTo(this.host,
      { backgroundColor: this.bgFrom(), color: this.colorFrom() },
      {
        backgroundColor: this.bgTo(), color: this.colorTo(), duration: 0.9, ease: 'inOut',
        scrollTrigger: { trigger: this.host, start: 'top 70%', once: true },
        onComplete: () => gsap.set(this.host, { clearProps: 'backgroundColor,color' }),
      });
  }
}

/**
 * Faixa infinita que reage à velocidade da rolagem
 * (clone: linhas do título que deslizam em direções opostas no scroll horizontal).
 * O host contém um único filho `.marquee__track` com o conteúdo duplicado.
 */
@Directive({ selector: '[appMarquee]' })
export class MarqueeDirective extends AnimDirective {
  readonly marqueeSpeed = input(40);
  readonly marqueeReverse = input(false);

  protected setup(): void {
    const track = this.host.firstElementChild as HTMLElement | null;
    if (!track) return;
    const dir = this.marqueeReverse() ? 1 : -1;
    const tween = gsap.fromTo(track, { xPercent: dir === -1 ? 0 : -50 }, {
      xPercent: dir === -1 ? -50 : 0, ease: 'none', duration: this.marqueeSpeed(), repeat: -1,
    });
    ScrollTrigger.create({
      trigger: this.host,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? tween.play() : tween.pause()),
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5);
        gsap.to(tween, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => { gsap.to(tween, { timeScale: 1, duration: 0.9 }); } });
      },
    });
  }
}
