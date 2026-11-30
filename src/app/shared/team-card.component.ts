import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TeamMember, displayArea, fullName, initials, shortCallName } from '../core/data/team';
import { ImageMaskDirective } from '../core/animations/media.directives';
import { WhatsappButtonComponent } from './whatsapp-button.component';

/**
 * Card do profissional (AGENTS.md 6.1–6.3 e 9):
 * nome (heading), profissão, especialidade SÓ com RQE, registro no conselho, bio só se fornecida,
 * e o botão "Agendar com …". Sem foto confirmada → avatar com as iniciais.
 */
@Component({
  selector: 'app-team-card',
  imports: [NgOptimizedImage, ImageMaskDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './team-card.component.html',
  styleUrl: './team-card.component.scss',
  host: { class: 'team-card', '[attr.data-group]': 'group()' },
})
export class TeamCardComponent {
  readonly member = input.required<TeamMember>();
  readonly group = input('');
  readonly priority = input(false);

  protected readonly name = computed(() => fullName(this.member()));
  protected readonly area = computed(() => displayArea(this.member()));
  protected readonly initials = computed(() => initials(this.member()));
  protected readonly ctaLabel = computed(() => `Agendar com ${shortCallName(this.member())}`);
  protected readonly ctaAria = computed(() => `Agendar com ${this.name()} pelo WhatsApp (abre em nova aba)`);
  protected readonly headingId = computed(() => `membro-${this.member().id}`);
}
