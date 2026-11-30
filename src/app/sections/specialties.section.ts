import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { MarqueeDirective } from '../core/animations/interaction.directives';
import { SPECIALTIES, Specialty } from '../core/data/specialties';
import { TeamMember, fullName, membersOfArea } from '../core/data/team';
import { TeamUiService } from '../core/team-ui.service';
import { SpecialtyIconComponent } from '../shared/specialty-icon.component';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { AvatarStackComponent } from '../shared/avatar-stack.component';
import { IconComponent } from '../shared/icon.component';
import { WhatsappService } from '../core/contact/whatsapp.service';

@Component({
  selector: 'app-specialties',
  imports: [RevealDirective, SplitTextDirective, MarqueeDirective, SpecialtyIconComponent, WhatsappButtonComponent, AvatarStackComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './specialties.section.html',
  styleUrl: './specialties.section.scss',
})
export class SpecialtiesSection {
  private readonly ui = inject(TeamUiService);

  private readonly wa = inject(WhatsappService);
  protected readonly items = SPECIALTIES.map((s) => ({ s, people: membersOfArea(s.id), ctx: this.wa.areaContext(s) }));
  protected readonly names = SPECIALTIES.map((s) => s.name);

  protected who(people: TeamMember[]): string {
    return people.length === 1 ? fullName(people[0]) : `${people.length} profissionais`;
  }

  protected showTeam(s: Specialty, ev: Event): void {
    ev.preventDefault();
    this.ui.filter(s.id, { scroll: true });
  }
}
