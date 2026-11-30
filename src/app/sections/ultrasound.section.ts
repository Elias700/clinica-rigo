import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { DrawDirective, OrganicMaskDirective, ParallaxDirective } from '../core/animations/media.directives';
import { ULTRASOUND_EXAMS } from '../core/data/site-content';
import { TeamMember, fullName, membersOfArea } from '../core/data/team';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { TeamCardComponent } from '../shared/team-card.component';
import { IconComponent, UiIcon } from '../shared/icon.component';

/**
 * Ultrassonografia. Os profissionais vêm de team.ts (área "ultrassonografia": Dra. Lara Rigno e,
 * pela ecocardiografia, Dr. Tiago Xavier). Os tipos de exame só aparecem quando a clínica confirmar
 * (ULTRASOUND_EXAMS em site-content.ts).
 */
@Component({
  selector: 'app-ultrasound',
  imports: [
    NgOptimizedImage, RevealDirective, SplitTextDirective, OrganicMaskDirective, ParallaxDirective, DrawDirective,
    WhatsappButtonComponent, TeamCardComponent, IconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ultrasound.section.html',
  styleUrl: './ultrasound.section.scss',
})
export class UltrasoundSection {
  protected readonly exams = ULTRASOUND_EXAMS;
  protected readonly people: TeamMember[] = membersOfArea('ultrassonografia');
  protected readonly steps: { icon: UiIcon; title: string; text: string }[] = [
    { icon: 'message', title: 'Agende pelo WhatsApp', text: 'Diga qual exame foi solicitado e escolha o melhor horário.' },
    { icon: 'clipboard', title: 'Receba a orientação de preparo', text: 'A equipe explica como se preparar antes do exame.' },
    { icon: 'building', title: 'Faça o exame na clínica', text: 'Em um ambiente calmo e acolhedor, aqui em Piatã.' },
  ];

  /** "Atendem nesta área: Dra. Lara Rigno (ultrassonografia) e Dr. Tiago Xavier (cardiologia e ecocardiografia)." */
  protected readonly teamSentence = (() => {
    const parts = this.people.map((m) => `${fullName(m)} (${m.area.toLowerCase()})`);
    const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} e ${parts[parts.length - 1]}` : parts.join('');
    return list ? `Atendem nesta área: ${list}.` : '';
  })();
}
