import { Directive, input } from '@angular/core';
import { gsap } from 'gsap';
import { AnimDirective } from './anim-base';
import { DUR } from './scroll-animation.service';

/** Parallax suave (clone: initAllParallax, ±15% → ±10%), desligado no celular. */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective extends AnimDirective {
  readonly appParallax = input<number | string>('');

  protected setup(): void {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const s = Number(this.appParallax()) || 10;
      gsap.fromTo(this.host, { yPercent: -s }, {
        yPercent: s,
        ease: 'none',
        scrollTrigger: { trigger: this.host.parentElement ?? this.host, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      });
    });
  }
}

/**
 * Foto surgindo por máscara arredondada + leve zoom-out (clone: animateSlide).
 * Usada nos retratos da equipe e nas fotos da clínica.
 */
@Directive({
  selector: '[appImageMask]',
  host: { 'data-mask': '' },
})
export class ImageMaskDirective extends AnimDirective {
  readonly maskDelay = input(0);

  protected setup(): void {
    const img = this.host.querySelector('img');
    const st = { trigger: this.host, start: 'top 88%', once: true };
    gsap.fromTo(this.host, { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.l + 0.15, ease: 'inOut', delay: this.maskDelay(), scrollTrigger: st,
      onComplete: () => gsap.set(this.host, { clipPath: 'none' }),
    });
    if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: DUR.l + 0.35, ease: 'out', delay: this.maskDelay(), scrollTrigger: st, clearProps: 'transform' });
  }
}

/** Máscara orgânica: um círculo que se abre do centro (assinatura "formas suaves"). */
@Directive({
  selector: '[appOrganicMask]',
  host: { 'data-organic-mask': '' },
})
export class OrganicMaskDirective extends AnimDirective {
  readonly maskOrigin = input('50% 60%');

  protected setup(): void {
    const o = this.maskOrigin();
    const img = this.host.querySelector('img');
    const st = { trigger: this.host, start: 'top 85%', once: true };
    gsap.fromTo(this.host, { clipPath: `circle(0% at ${o})` }, {
      clipPath: `circle(75% at ${o})`, duration: DUR.l + 0.3, ease: 'dive', scrollTrigger: st,
      onComplete: () => gsap.set(this.host, { clipPath: 'none' }),
    });
    if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: DUR.l + 0.5, ease: 'out', scrollTrigger: st, clearProps: 'transform' });
  }
}

/** Ícones de linha que se desenham ao entrar na tela (traços com pathLength="1"). */
@Directive({ selector: '[appDraw]' })
export class DrawDirective extends AnimDirective {
  readonly drawDelay = input(0);

  protected setup(): void {
    const paths = this.host.querySelectorAll('path, circle, rect');
    if (!paths.length) return;
    gsap.fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1 }, {
      strokeDashoffset: 0, duration: 1.2, ease: 'inOut', stagger: 0.12, delay: this.drawDelay(),
      scrollTrigger: { trigger: this.host, start: 'top 88%', once: true },
    });
  }
}
