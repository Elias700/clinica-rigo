import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ParallaxDirective } from '../core/animations/media.directives';
import { ScrollAnimationService } from '../core/animations/scroll-animation.service';
import { TEAM, fullName } from '../core/data/team';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

/** Profissionais nos arcos do hero (somente fotos ✅). Ajuste os ids para trocar. */
const HERO_IDS = ['isabela-oliveira', 'tiago-xavier', 'larley-araujo'];

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, ParallaxDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.section.html',
  styleUrl: './hero.section.scss',
})
export class HeroSection {
  private readonly anim = inject(ScrollAnimationService);
  private readonly doc = inject(DOCUMENT);
  protected readonly arches = HERO_IDS
    .map((id) => TEAM.find((m) => m.id === id && m.enabled && m.photo))
    .filter((m) => !!m)
    .map((m) => ({ src: m.photo as string, alt: `Retrato ${m.title === 'Dra.' ? 'da' : m.title === 'Dr.' ? 'do' : 'de'} ${fullName(m)}` }));

  protected goTeam(event: MouseEvent): void {
    const el = this.doc.getElementById('equipe');
    if (!el) return;
    event.preventDefault();
    this.anim.scrollToElement(el);
  }
}
