import { Directive, input } from '@angular/core';
import { gsap } from 'gsap';
import { AnimDirective } from './anim-base';
import { DUR, STAGGER } from './scroll-animation.service';

export type RevealMode = 'up' | 'fade' | 'children' | 'line' | 'grow';

/**
 * Entrada no scroll (clone: animateCtn / animateLine).
 * - up: sobe com fade · fade: só fade · children: filhos em stagger
 * - line: linha que se desenha (clip-path) · grow: divisor vertical (scaleY)
 */
@Directive({
  selector: '[appReveal]',
  host: { '[attr.data-reveal]': 'mode()' },
})
export class RevealDirective extends AnimDirective {
  readonly appReveal = input<RevealMode | ''>('');
  readonly revealDelay = input(0);
  readonly revealStagger = input(STAGGER);
  readonly revealStart = input('top 85%');

  protected mode(): RevealMode {
    return this.appReveal() || 'up';
  }

  protected setup(): void {
    const mode = this.mode();
    const st = { trigger: this.host, start: this.revealStart(), once: true };
    const y = this.isMobile() ? 24 : 48;

    switch (mode) {
      case 'line':
        gsap.fromTo(this.host, { opacity: 1, clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: DUR.l, delay: this.revealDelay(), ease: 'inOut', scrollTrigger: st });
        break;
      case 'grow':
        gsap.fromTo(this.host, { opacity: 1, scaleY: 0 },
          { scaleY: 1, duration: DUR.l, delay: this.revealDelay(), ease: 'inOut', scrollTrigger: st });
        break;
      case 'fade':
        gsap.fromTo(this.host, { opacity: 0 }, { opacity: 1, duration: DUR.l, delay: this.revealDelay(), scrollTrigger: st });
        break;
      case 'children':
        gsap.fromTo(Array.from(this.host.children), { opacity: 0, y },
          { opacity: 1, y: 0, duration: DUR.l, delay: this.revealDelay(), stagger: this.revealStagger(), clearProps: 'transform', scrollTrigger: st });
        break;
      default:
        gsap.fromTo(this.host, { opacity: 0, y },
          { opacity: 1, y: 0, duration: DUR.l, delay: this.revealDelay(), clearProps: 'transform', scrollTrigger: st });
    }
  }
}
