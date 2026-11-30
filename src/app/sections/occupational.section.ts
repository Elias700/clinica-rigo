import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RevealDirective } from '../core/animations/reveal.directive';
import { SplitTextDirective } from '../core/animations/split-text.directive';
import { MagneticDirective } from '../core/animations/interaction.directives';
import { DrawDirective, ImageMaskDirective, ParallaxDirective } from '../core/animations/media.directives';
import { OCCUPATIONAL_SERVICES } from '../core/data/site-content';
import { memberById, membersOfArea } from '../core/data/team';
import { WhatsappButtonComponent } from '../shared/whatsapp-button.component';
import { TeamCardComponent } from '../shared/team-card.component';
import { IconComponent, UiIcon } from '../shared/icon.component';

/**
 * Medicina do trabalho (para empresas). Não lista exames (ASO, PCMSO etc.) até a clínica confirmar:
 * a lista fica em OCCUPATIONAL_SERVICES (site-content.ts) e aparece sozinha quando preenchida.
 */
@Component({
  selector: 'app-occupational',
  imports: [
    NgOptimizedImage, RevealDirective, SplitTextDirective, MagneticDirective, DrawDirective, ImageMaskDirective,
    ParallaxDirective, WhatsappButtonComponent, TeamCardComponent, IconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './occupational.section.html',
  styleUrl: './occupational.section.scss',
})
export class OccupationalSection {
  protected readonly services = OCCUPATIONAL_SERVICES;
  protected readonly doctor = memberById('vinicius-ramos') ?? membersOfArea('medicina-do-trabalho')[0];
  protected readonly benefits: { icon: UiIcon; title: string; text: string }[] = [
    {
      icon: 'clipboard',
      title: 'Atendimento organizado para a sua equipe',
      text: 'Fale com a clínica pelo WhatsApp e organize o atendimento dos seus colaboradores de forma simples.',
    },
    {
      icon: 'users',
      title: 'Equipe multiprofissional no mesmo lugar',
      text: 'Medicina do trabalho, clínica médica, cardiologia e outras áreas num só endereço.',
    },
    {
      icon: 'pin',
      title: 'Localização em Piatã',
      text: 'Acesso prático para empresas e colaboradores de Piatã e região, em Salvador.',
    },
  ];
}
