import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ParallaxDirective } from '../core/animations/media.directives';
import { ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { ACTIVE_TEAM, TeamMember, fullName, memberById } from '../core/data/team';
import { SPECIALTIES } from '../core/data/specialties';
import { CLINIC } from '../core/data/site-content';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { QuickBookingComponent } from '../shared/quick-booking.component';
import { AvatarStackComponent } from '../shared/avatar-stack.component';

/**
 * Colagem do hero (retratos padronizados). Troque os ids para mudar quem aparece.
 * Destaque para a Dra. Nathalia Rigo (card principal) e a Dra. Lara Rigno (card lateral maior).
 */
const MAIN = 'nathalia-rigo';
const SIDE = ['lara-rigno', 'tiago-xavier'];

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, ParallaxDirective, WhatsappButtonComponent, QuickBookingComponent, AvatarStackComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.section.html',
  styleUrl: './hero.section.scss',
})
export class HeroSection {
  private readonly anim = inject(ScrollAnimationService);
  private readonly doc = inject(DOCUMENT);

  protected readonly main = memberById(MAIN);
  protected readonly side = SIDE.map(memberById).filter((m): m is TeamMember => !!m?.photo);
  /** Indicadores reais, calculados a partir de team.ts e specialties.ts (nada inventado). */
  protected readonly teamCount = ACTIVE_TEAM.length;
  protected readonly areaCount = SPECIALTIES.length;
  protected readonly team = ACTIVE_TEAM;
  protected readonly place = `${CLINIC.neighborhood} · ${CLINIC.city}`;

  protected name(m: TeamMember): string {
    return fullName(m);
  }

  protected goTeam(event: MouseEvent): void {
    const el = this.doc.getElementById('equipe');
    if (!el) return;
    event.preventDefault();
    this.anim.scrollToElement(el);
  }
}
