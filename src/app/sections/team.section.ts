import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, ElementRef, afterNextRender, computed, inject,
  signal, viewChild,
} from '@angular/core';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { ACTIVE_TEAM, TeamMember, fullName } from '../core/data/team';
import { SPECIALTIES } from '../core/data/specialties';
import { TeamFilter, TeamUiService } from '../core/team-ui.service';
import { TeamCardComponent } from '../shared/team-card.component';

/**
 * Equipe: filtro por área (FLIP), grid editorial no desktop e carrossel com indicadores no celular.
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
  private readonly ui = inject(TeamUiService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly grid = viewChild.required<ElementRef<HTMLElement>>('grid');

  protected readonly members = ACTIVE_TEAM;
  protected readonly filters = [
    { id: 'todos' as TeamFilter, label: 'Todos' },
    ...SPECIALTIES.map((s) => ({ id: s.id as TeamFilter, label: s.short })),
  ];
  protected readonly active = this.ui.area;
  protected readonly visible = computed(() => this.members.filter((m) => this.matches(m)));
  protected readonly announcement = computed(() => {
    const n = this.visible().length;
    const f = this.filters.find((x) => x.id === this.active());
    const where = this.active() === 'todos' ? 'toda a equipe' : `em ${f?.label}`;
    return `Mostrando ${n} ${n === 1 ? 'profissional' : 'profissionais'} ${where}.`;
  });
  /** Carrossel (celular): índice do card em destaque. */
  protected readonly current = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(this.ui.register((a) => this.select(a)));
    afterNextRender(() => {
      const el = this.grid().nativeElement;
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const items = this.visibleItems();
          if (!items.length) return;
          const left = el.scrollLeft;
          let best = 0;
          let bestD = Infinity;
          items.forEach((it, i) => {
            const d = Math.abs(it.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft) - left);
            if (d < bestD) { bestD = d; best = i; }
          });
          if (best !== this.current()) this.current.set(best);
        });
      };
      el.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => el.removeEventListener('scroll', onScroll));
    });
  }

  protected matches(m: TeamMember): boolean {
    const a = this.active();
    return a === 'todos' || m.areas.includes(a);
  }

  protected name(m: TeamMember): string {
    return fullName(m);
  }

  protected select(area: TeamFilter): void {
    if (area === this.active()) return;
    const grid = this.grid().nativeElement;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.tg__item'));
    const reset = () => {
      grid.scrollTo({ left: 0 });
      this.current.set(0);
    };
    if (!this.anim.enabled || getComputedStyle(grid).display === 'flex') {
      this.active.set(area);
      this.cdr.detectChanges();
      reset();
      this.anim.refresh();
      return;
    }
    // Os cards que ficam continuam no fluxo (só os que saem ficam absolutos) e a altura do grid
    // transita da antiga para a nova: antes, com `absolute: true`, o grid ficava com altura 0
    // durante a animação e a seção de baixo subia na tela e descia de novo.
    gsap.killTweensOf(grid);
    const before = grid.offsetHeight;
    const state = Flip.getState(cards, { props: 'opacity' });
    this.active.set(area);
    this.cdr.detectChanges(); // aplica o filtro agora, para o Flip medir o estado final
    reset();
    const after = grid.offsetHeight;
    gsap.fromTo(grid, { height: before }, { height: after, duration: 0.65, ease: 'out', clearProps: 'height' });
    Flip.from(state, {
      duration: 0.65,
      ease: 'out',
      scale: false,
      absoluteOnLeave: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: 'out', stagger: 0.04 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25 }),
      onComplete: () => this.anim.refresh(),
    });
  }

  protected goTo(i: number): void {
    const it = this.visibleItems()[i];
    if (!it) return;
    const grid = this.grid().nativeElement;
    grid.scrollTo({ left: it.offsetLeft - parseFloat(getComputedStyle(grid).paddingLeft), behavior: this.anim.reduced ? 'auto' : 'smooth' });
  }

  private visibleItems(): HTMLElement[] {
    return Array.from(this.grid().nativeElement.querySelectorAll<HTMLElement>('.tg__item:not(.is-out)'));
  }
}
