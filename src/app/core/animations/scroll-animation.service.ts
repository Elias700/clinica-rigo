import { DOCUMENT, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { Flip } from 'gsap/Flip';
import type Lenis from 'lenis';

/** Ritmo (clone: .4/.8/1.2 → mais curto, AGENTS.md seção 4). */
export const DUR = { s: 0.35, m: 0.6, l: 0.85 } as const;
export const STAGGER = 0.08;
export const MQ_DESKTOP = '(min-width: 1024px)';
export const MQ_FINE = '(hover: hover) and (pointer: fine)';

/**
 * Inicializa GSAP + plugins e o smooth scroll (Lenis, só desktop).
 * Port de initLenis / CustomEase do clone (docs/clone-analysis.md).
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly doc = inject(DOCUMENT);
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Animações permitidas (browser, JS iniciado a tempo e sem prefers-reduced-motion). */
  enabled = false;
  reduced = false;
  lenis: Lenis | null = null;

  private ready = false;
  private queue: (() => void)[] = [];

  init(): void {
    if (!this.isBrowser || this.ready) return;
    const html = this.doc.documentElement;
    const win = this.doc.defaultView as Window;

    gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip);
    CustomEase.create('out', '0.25,1,0.5,1');
    CustomEase.create('inOut', '0.75,0,0.25,1');
    CustomEase.create('dive', '0.6,0,0,1');
    gsap.defaults({ ease: 'out', duration: DUR.m });
    ScrollTrigger.config({ ignoreMobileResize: true });

    this.reduced = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.enabled = !this.reduced && html.classList.contains('js-anim');
    html.classList.add('anim-ready');

    if (this.enabled && win.matchMedia(`${MQ_DESKTOP} and ${MQ_FINE}`).matches) {
      void this.startLenis();
    }

    this.ready = true;
    const pending = this.queue;
    this.queue = [];
    pending.forEach((fn) => fn());

    this.doc.fonts?.ready.then(() => ScrollTrigger.refresh());
    win.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  /** Executa quando o GSAP estiver pronto (no browser). */
  whenReady(fn: () => void): void {
    if (!this.isBrowser) return;
    if (this.ready) fn();
    else this.queue.push(fn);
  }

  private async startLenis(): Promise<void> {
    const { default: LenisCtor } = await import('lenis');
    const lenis = new LenisCtor({
      duration: 1.0,
      smoothWheel: true,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    this.lenis = lenis;
  }

  /** Rola até a seção compensando o header fixo e move o foco para ela. */
  scrollToElement(target: HTMLElement): void {
    const header = parseFloat(getComputedStyle(this.doc.documentElement).getPropertyValue('--header-h')) || 72;
    const focus = () => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    if (this.lenis) {
      this.lenis.scrollTo(target, { offset: -header, duration: 1.1, onComplete: focus });
    } else {
      target.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth', block: 'start' });
      focus();
    }
  }

  refresh(): void {
    if (this.ready) ScrollTrigger.refresh();
  }

  stopScroll(stop: boolean): void {
    if (!this.lenis) return;
    if (stop) this.lenis.stop();
    else this.lenis.start();
  }
}
