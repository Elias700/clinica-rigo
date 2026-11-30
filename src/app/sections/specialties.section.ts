import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { MarqueeDirective } from '../core/animations/interaction.directives';
import { VISIBLE_SPECIALTIES } from '../core/data/specialties';
import { SpecialtyIconComponent } from '../shared/specialty-icon.component';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';

/**
 * Áreas de atendimento como serviços da clínica (AGENTS.md 6.3):
 * nenhum card cita um médico; as áreas ocultas ficam fora (specialties.ts → visible: false).
 */
@Component({
  selector: 'app-specialties',
  imports: [RevealDirective, SplitTextDirective, MarqueeDirective, SpecialtyIconComponent, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './specialties.section.html',
  styleUrl: './specialties.section.scss',
})
export class SpecialtiesSection {
  protected readonly items = VISIBLE_SPECIALTIES;
  protected readonly names = VISIBLE_SPECIALTIES.map((s) => s.name);
}
