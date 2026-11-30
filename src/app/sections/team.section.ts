import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { ACTIVE_TEAM, TeamMember, filterGroup } from '../core/data/team';
import { TeamCardComponent } from '../shared/team-card.component';

const ALL = 'Todos';

/**
 * Equipe (seção-chave). O filtro usa grupos que nunca revelam especialidade sem RQE:
 * hoje "Médicos · Nutrição · Enfermagem"; com RQE confirmado, a especialidade vira um grupo.
 */
@Component({
  selector: 'app-team',
  imports: [RevealDirective, SplitTextDirective, TeamCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './team.section.html',
  styleUrl: './team.section.scss',
})
export class TeamSection {
  private readonly anim = inject(ScrollAnimationService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly grid = viewChild.required<ElementRef<HTMLElement>>('grid');

  protected readonly members = ACTIVE_TEAM.map((m) => ({ m, group: filterGroup(m) }));
  protected readonly groups = [ALL, ...new Set(this.members.map((x) => x.group))];
  protected readonly active = signal(ALL);
  protected readonly count = computed(() => this.members.filter((x) => this.isVisible(x.group)).length);
  protected readonly announcement = computed(() => {
    const n = this.count();
    const label = this.active() === ALL ? 'toda a equipe' : this.active().toLowerCase();
    return `Mostrando ${n} ${n === 1 ? 'profissional' : 'profissionais'}: ${label}.`;
  });

  protected isVisible(group: string): boolean {
    return this.active() === ALL || this.active() === group;
  }

  protected trackMember(_: number, x: { m: TeamMember }): string {
    return x.m.id;
  }

  protected select(group: string): void {
    if (group === this.active()) return;
    const cards = Array.from(this.grid().nativeElement.querySelectorAll<HTMLElement>('app-team-card'));
    if (!this.anim.enabled) {
      this.active.set(group);
      this.anim.refresh();
      return;
    }
    const state = Flip.getState(cards, { props: 'opacity' });
    this.active.set(group);
    this.cdr.detectChanges(); // aplica o filtro no DOM agora, para o Flip medir o estado final
    Flip.from(state, {
      duration: 0.6,
      ease: 'out',
      absolute: true,
      scale: false,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: 'out' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
      onComplete: () => this.anim.refresh(),
    });
  }
}
