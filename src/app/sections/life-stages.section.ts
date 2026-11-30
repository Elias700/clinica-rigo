import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { gsap } from 'gsap';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { ImageMaskDirective } from '../core/animations/media.directives';
import { MQ_DESKTOP, ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { LIFE_STAGES, Specialty, specialtiesForStage } from '../core/data/specialties';
import { ACTIVE_TEAM, memberById } from '../core/data/team';
import { TeamUiService } from '../core/team-ui.service';
import { AvatarStackComponent } from '../shared/avatar-stack.component';

/**
 * Fases da vida. SEM pin (o pin com position: fixed era o que repetia a seção nos prints de página
 * inteira): a linha que liga as fases se desenha conforme a rolagem, e cada fase entra em reveal.
 * Os chips de área levam ao filtro da equipe.
 */
@Component({
  selector: 'app-life-stages',
  imports: [NgOptimizedImage, RevealDirective, SplitTextDirective, ImageMaskDirective, AvatarStackComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './life-stages.section.html',
  styleUrl: './life-stages.section.scss',
})
export class LifeStagesSection {
  private readonly ui = inject(TeamUiService);
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');

  protected readonly stages = LIFE_STAGES.map((s) => {
    const areas = specialtiesForStage(s.id);
    const people = ACTIVE_TEAM.filter((m) => m.areas.some((a) => areas.some((x) => x.id === a)));
    const member = memberById(s.memberId);
    return { ...s, areas, people, image: member?.photo ?? null, imageAlt: member?.photoAlt ?? '' };
  });

  constructor() {
    const anim = inject(ScrollAnimationService);
    let ctx: gsap.Context | undefined;
    afterNextRender(() => {
      anim.whenReady(() => {
        if (!anim.enabled) return;
        const el = this.root().nativeElement;
        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          mm.add(MQ_DESKTOP, () => {
            const line = el.querySelector<SVGPathElement>('.stages__line path');
            if (!line) return;
            gsap.fromTo(line, { strokeDasharray: 1, strokeDashoffset: 1 }, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: { trigger: el.querySelector('.stages__list'), start: 'top 85%', end: 'bottom 60%', scrub: 0.6 },
            });
          });
        }, el);
      });
    });
    inject(DestroyRef).onDestroy(() => ctx?.revert());
  }

  protected pick(area: Specialty, ev: Event): void {
    ev.preventDefault();
    this.ui.filter(area.id, { scroll: true });
  }
}
