import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ImageMaskDirective } from '../core/animations/media.directives';
import { TeamMember, fullName, initials, registry, shortName } from '../core/data/team';
import { TeamUiService } from '../core/team-ui.service';
import { WhatsappButtonComponent } from './whatsapp-button.component';
import { IconComponent } from './icon.component';

/**
 * Card do profissional (4:5): foto no card inteiro, gradiente na base, nome, área num chip e registro.
 * Desktop: no hover/foco a foto aproxima, sobe a faixa com "Agendar" e "Ver perfil" e aparece a borda dourada.
 * Celular/toque: o botão de agendar fica sempre visível.
 * Sem foto: placeholder sálvia com iniciais grandes, no mesmo tamanho.
 */
@Component({
  selector: 'app-team-card',
  imports: [NgOptimizedImage, ImageMaskDirective, WhatsappButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './team-card.component.html',
  styleUrl: './team-card.component.scss',
})
export class TeamCardComponent {
  private readonly ui = inject(TeamUiService);

  readonly member = input.required<TeamMember>();
  readonly priority = input(false);
  readonly sizes = input('(min-width: 1280px) 300px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw');
  /** Nível do título (h3 dentro da seção da equipe). */
  readonly headingLevel = input<2 | 3>(3);
  readonly showProfile = input(true);
  readonly place = input('equipe');
  /** Atraso da máscara (stagger entre os cards da mesma linha). */
  readonly maskDelay = input(0);

  protected readonly name = computed(() => fullName(this.member()));
  protected readonly registry = computed(() => registry(this.member()));
  protected readonly initials = computed(() => initials(this.member()));
  protected readonly ctaLabel = computed(() => `Agendar com ${shortName(this.member())}`);
  protected readonly ctaAria = computed(() => `Agendar com ${this.name()} pelo WhatsApp (abre em nova aba)`);
  protected readonly context = computed(() => ({ kind: 'professional' as const, message: this.member().whatsappMessage }));

  protected open(ev: Event): void {
    this.ui.openProfile(this.member(), ev.currentTarget as HTMLElement);
  }
}
