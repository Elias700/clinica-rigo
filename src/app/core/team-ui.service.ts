import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { AreaId, TeamMember } from './data/team';
import { ScrollAnimationService } from './animations/scroll-animation.service';

export type TeamFilter = AreaId | 'todos';

/**
 * Estado compartilhado da equipe: o filtro por área e o perfil aberto.
 * Os chips das fases da vida, dos cards de área e do rodapé usam `filter(...)` para levar o
 * visitante direto aos profissionais daquela área.
 */
@Injectable({ providedIn: 'root' })
export class TeamUiService {
  private readonly doc = inject(DOCUMENT);
  private readonly anim = inject(ScrollAnimationService);

  readonly area = signal<TeamFilter>('todos');
  readonly profile = signal<TeamMember | null>(null);

  /** A seção da equipe registra aqui a troca animada (Flip). Sem ela (ainda não hidratada), só muda o estado. */
  private handler?: (area: TeamFilter) => void;
  private returnFocus: HTMLElement | null = null;

  register(handler: (area: TeamFilter) => void): () => void {
    this.handler = handler;
    return () => {
      if (this.handler === handler) this.handler = undefined;
    };
  }

  filter(area: TeamFilter, opts: { scroll?: boolean } = {}): void {
    if (this.handler) this.handler(area);
    else this.area.set(area);
    if (opts.scroll) {
      const target = this.doc.getElementById('equipe');
      if (target) this.anim.scrollToElement(target);
    }
  }

  openProfile(member: TeamMember, trigger?: HTMLElement | null): void {
    this.returnFocus = trigger ?? (this.doc.activeElement as HTMLElement | null);
    this.profile.set(member);
  }

  closeProfile(): void {
    this.profile.set(null);
    const el = this.returnFocus;
    this.returnFocus = null;
    if (el && this.doc.contains(el)) setTimeout(() => el.focus(), 0);
  }
}
