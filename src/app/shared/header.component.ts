import {
  ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { NAV_LINKS, SITE } from '../core/data/site-content';
import { ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { WhatsappButtonComponent } from './whatsapp-button.component';

@Component({
  selector: 'app-header',
  imports: [WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  host: {
    class: 'site-header',
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-open]': 'open()',
    '(document:keydown.escape)': 'close(true)',
  },
})
export class HeaderComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  protected readonly links = NAV_LINKS;
  protected readonly siteName = SITE.name;
  protected readonly scrolled = signal(false);
  protected readonly open = signal(false);
  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');
  private readonly toggle = viewChild<ElementRef<HTMLButtonElement>>('toggle');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  protected toggleMenu(): void {
    if (this.open()) {
      this.close(true);
      return;
    }
    this.open.set(true);
    this.doc.body.style.overflow = 'hidden';
    this.anim.stopScroll(true);
    setTimeout(() => this.menu()?.nativeElement.querySelector<HTMLElement>('a, button')?.focus(), 50);
  }

  close(returnFocus = false): void {
    if (!this.open()) return;
    this.open.set(false);
    this.doc.body.style.overflow = '';
    this.anim.stopScroll(false);
    if (returnFocus) this.toggle()?.nativeElement.focus();
  }

  /** Âncoras: rola compensando o header fixo e leva o foco para a seção. */
  protected go(event: MouseEvent, href: string): void {
    const id = href.replace(/^\/?#/, '');
    const target = this.doc.getElementById(id);
    if (!target) {
      // em outra página (ex.: política de privacidade): volta para a home na seção
      event.preventDefault();
      this.close();
      void this.router.navigateByUrl(`/#${id}`);
      return;
    }
    event.preventDefault();
    this.close();
    history.replaceState(null, '', `#${id}`);
    this.anim.scrollToElement(target);
  }

  protected goTop(event: MouseEvent): void {
    const main = this.doc.getElementById('inicio');
    if (!main) return;
    event.preventDefault();
    this.close();
    history.replaceState(null, '', ' ');
    this.anim.scrollToElement(main);
  }

  /** Trap de foco no menu mobile. */
  protected trap(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.open()) return;
    const root = this.menu()?.nativeElement;
    if (!root) return;
    const items = [this.toggle()!.nativeElement, ...Array.from(root.querySelectorAll<HTMLElement>('a, button'))];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
