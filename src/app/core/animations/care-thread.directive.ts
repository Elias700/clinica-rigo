import { Directive } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimDirective } from './anim-base';
import { MQ_DESKTOP } from './scroll-animation.service';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * "O fio do cuidado": uma linha sálvia que percorre a página e se desenha com a rolagem.
 *
 * Âncoras (atributo data-thread nos elementos dentro do host):
 *  - "title": o título do hero, que o fio contorna (início);
 *  - "left" | "right": seções; o fio desce pela margem daquele lado e cruza entre as seções;
 *  - "end": o CTA final, que o fio envolve num laço (fim).
 * Só no desktop (≥ 1024px). No celular, a página usa divisores curtos (.thread-divider).
 */
@Directive({ selector: '[appCareThread]' })
export class CareThreadDirective extends AnimDirective {
  private svg?: SVGSVGElement;
  private path?: SVGPathElement;
  private samples: { len: number; y: number }[] = [];
  private total = 0;

  protected setup(): void {
    const mm = gsap.matchMedia();
    mm.add(MQ_DESKTOP, () => {
      this.createSvg();
      const setOffset = gsap.quickTo(this.path!, 'strokeDashoffset', { duration: 0.7, ease: 'power3' });

      const update = (immediate = false) => {
        if (!this.total) return;
        const hostTop = this.host.getBoundingClientRect().top + window.scrollY;
        const targetY = window.scrollY + window.innerHeight * 0.7 - hostTop;
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
        const len = atEnd ? this.total : this.lengthAtY(targetY);
        if (immediate) gsap.set(this.path!, { strokeDashoffset: this.total - len });
        else setOffset(this.total - len);
      };

      const rebuild = () => {
        this.build();
        update(true);
      };

      ScrollTrigger.addEventListener('refresh', rebuild);
      const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => update() });
      rebuild();
      gsap.delayedCall(1.8, rebuild); // depois das entradas do hero (CSS)

      return () => {
        ScrollTrigger.removeEventListener('refresh', rebuild);
        st.kill();
        this.svg?.remove();
        this.svg = undefined;
        this.path = undefined;
      };
    });
  }

  private createSvg(): void {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'care-thread');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.6');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(path);
    this.host.appendChild(svg);
    this.svg = svg;
    this.path = path;
  }

  private build(): void {
    if (!this.svg || !this.path) return;
    const hostRect = this.host.getBoundingClientRect();
    const W = this.host.clientWidth;
    const H = this.host.scrollHeight;
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this.svg.setAttribute('width', String(W));
    this.svg.setAttribute('height', String(H));

    const rel = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { top: r.top - hostRect.top, left: r.left - hostRect.left, width: r.width, height: r.height, bottom: r.bottom - hostRect.top, right: r.right - hostRect.left };
    };
    // o fio corre no meio da margem lateral, fora do conteúdo
    const container = this.host.querySelector<HTMLElement>('.container');
    const contentLeft = container
      ? container.getBoundingClientRect().left - hostRect.left + parseFloat(getComputedStyle(container).paddingLeft)
      : 40;
    const gutter = Math.max(12, contentLeft / 2);
    const xFor = (side: string) => (side === 'right' ? W - gutter : gutter);

    // seções fixadas (pin) ficam dentro de um .pin-spacer: mede pelo espaçador
    const box = (el: HTMLElement) => {
      const spacer = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : null;
      const r = rel(spacer ?? el);
      return { ...r, bottom: r.top + el.offsetHeight };
    };

    const anchors = Array.from(this.host.querySelectorAll<HTMLElement>('[data-thread]'));
    let d = '';
    let cur = { x: 0, y: 0 };
    /** Troca de lado SÓ na fronteira entre seções (área de respiro), com tangentes horizontais. */
    const crossAt = (x: number, y: number) => {
      if (cur.y < y - 56) d += ` L ${cur.x} ${y - 56}`;
      if (Math.abs(cur.x - x) < 1) {
        d += ` L ${x} ${y + 56}`;
      } else {
        d += ` C ${cur.x} ${y}, ${x} ${y}, ${x} ${y + 56}`;
      }
      cur = { x, y: y + 56 };
    };

    for (const a of anchors) {
      const type = a.dataset['thread'] ?? 'left';
      if (type === 'title') {
        // sublinha "humanizado.", faz um laço suave e desce pelo vão entre o texto e as fotos
        const r = rel(a);
        const yU = r.bottom + 4;
        d = `M ${r.left - 6} ${yU - 2}`;
        d += ` C ${r.left + r.width * 0.3} ${yU + 10}, ${r.left + r.width * 0.75} ${yU + 6}, ${r.right + 18} ${yU - 8}`;
        d += ` C ${r.right + 70} ${yU - 24}, ${r.right + 76} ${r.top - 26}, ${r.right + 34} ${r.top - 18}`;
        d += ` C ${r.right - 4} ${r.top - 10}, ${r.right + 8} ${r.top + r.height * 0.6}, ${r.right + 60} ${r.top + r.height * 0.45}`;
        cur = { x: r.right + 60, y: r.top + r.height * 0.45 };
        const hero = a.closest('section') as HTMLElement | null;
        const art = hero?.querySelector('.hero__art');
        const gx = art ? rel(art).left - 36 : r.right + 90;
        const heroBottom = hero ? box(hero).bottom : r.bottom + 300;
        d += ` C ${cur.x + 50} ${cur.y + 10}, ${gx} ${cur.y + 30}, ${gx} ${cur.y + 150}`;
        d += ` L ${gx} ${heroBottom - 56}`;
        cur = { x: gx, y: heroBottom - 56 };
      } else if (type === 'end') {
        // entra na última seção pela borda e termina num laço em volta do CTA final
        const sec = a.closest('section') as HTMLElement | null;
        if (sec) crossAt(xFor('left'), box(sec).top);
        const r0 = rel(a.querySelector('a') ?? a);
        const shift = Number(gsap.getProperty(a, 'y')) || 0; // desconta o deslocamento do reveal
        const r = { ...r0, top: r0.top - shift, bottom: r0.bottom - shift };
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const rx = r.width / 2 + 28;
        const ry = r.height / 2 + 22;
        d += ` C ${cur.x} ${cy - ry * 2}, ${cx - rx} ${cy - ry * 1.6}, ${cx - rx} ${cy}`;
        d += ` A ${rx} ${ry} 0 0 0 ${cx} ${cy + ry}`;
        d += ` A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`;
        d += ` A ${rx} ${ry} 0 0 0 ${cx} ${cy - ry}`;
        d += ` C ${cx - rx * 0.7} ${cy - ry}, ${cx - rx * 1.15} ${cy - ry * 0.3}, ${cx - rx * 0.9} ${cy + ry * 0.6}`;
        cur = { x: cx - rx * 0.9, y: cy + ry * 0.6 };
      } else {
        const r = box(a);
        const x = xFor(type);
        if (!d) {
          d = `M ${x} ${r.top + 40}`;
          cur = { x, y: r.top + 40 };
        } else {
          crossAt(x, r.top);
        }
        d += ` L ${x} ${r.bottom - 56}`;
        cur = { x, y: r.bottom - 56 };
      }
    }

    this.path.setAttribute('d', d.trim());
    this.total = d ? this.path.getTotalLength() : 0;
    gsap.set(this.path, { strokeDasharray: this.total, strokeDashoffset: this.total });

    // amostras (comprimento → y máximo alcançado), para desenhar até a altura da tela
    this.samples = [];
    const N = 600;
    let maxY = -Infinity;
    for (let i = 0; i <= N; i++) {
      const len = (this.total * i) / N;
      maxY = Math.max(maxY, this.path.getPointAtLength(len).y);
      this.samples.push({ len, y: maxY });
    }
  }

  private lengthAtY(y: number): number {
    const s = this.samples;
    if (!s.length || y <= s[0].y) return 0;
    let lo = 0;
    let hi = s.length - 1;
    if (y >= s[hi].y) return this.total;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (s[mid].y < y) lo = mid + 1;
      else hi = mid;
    }
    return s[lo].len;
  }
}
