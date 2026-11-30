import { Directive, input } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { AnimDirective } from './anim-base';
import { DUR } from './scroll-animation.service';

/**
 * Título com reveal por linha, com máscara (clone: animateTextH/animateTextP).
 * Por linha (e não por letra) para ficar mais calmo e legível para o público idoso.
 */
@Directive({
  selector: '[appSplitText]',
  host: { 'data-split': '' },
})
export class SplitTextDirective extends AnimDirective {
  readonly splitDelay = input(0);
  readonly splitStart = input('top 88%');

  protected setup(): void {
    const el = this.host;
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: DUR.l,
          stagger: 0.08,
          ease: 'out',
          delay: this.splitDelay(),
          scrollTrigger: { trigger: el, start: this.splitStart(), once: true },
        });
      },
    });
  }
}
