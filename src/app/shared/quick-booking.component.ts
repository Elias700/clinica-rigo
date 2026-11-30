import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { WhatsappService } from '../core/contact/whatsapp.service';
import { ACTIVE_TEAM, AreaId, fullName } from '../core/data/team';
import { SPECIALTIES } from '../core/data/specialties';
import { WhatsappIconComponent } from './whatsapp-button.component';
import { IconComponent } from './icon.component';
import { SelectComponent } from './select.component';
import { areaOptions, memberOptions } from './select-options';

/**
 * Agendamento rápido: especialidade + profissional (opcional, filtrado pela área) → WhatsApp com a
 * mensagem já preenchida. Sem escolha, usa a mensagem geral.
 */
@Component({
  selector: 'app-quick-booking',
  imports: [WhatsappIconComponent, IconComponent, SelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="qb" role="group" [attr.aria-labelledby]="uid + '-t'">
      <p class="qb__title" [id]="uid + '-t'">
        <app-icon name="calendar" [size]="20" /> Agende em poucos cliques
      </p>
      <div class="qb__fields">
        <div class="qb__field">
          <span class="qb__label" [id]="uid + '-a'">Especialidade</span>
          <app-select
            [options]="areaOpts"
            [value]="area()"
            (valueChange)="setArea($event)"
            [labelledBy]="uid + '-a'"
            [inputId]="uid + '-area'"
            placeholder="Escolha a área"
            leadingIcon="grid"
          />
        </div>
        <div class="qb__field">
          <span class="qb__label" [id]="uid + '-p'">Profissional <span class="qb__opt">(opcional)</span></span>
          <app-select
            [options]="people()"
            [value]="person()"
            (valueChange)="person.set($event)"
            [labelledBy]="uid + '-p'"
            [inputId]="uid + '-prof'"
            placeholder="Qualquer profissional"
            leadingIcon="users"
          />
        </div>
        <a class="btn qb__btn" [href]="href()" target="_blank" rel="noopener" [attr.data-cta]="'whatsapp-' + place()"
          [attr.aria-label]="'Agendar pelo WhatsApp' + summary() + ' (abre em nova aba)'">
          <app-whatsapp-icon [size]="20" />
          <span>Agendar pelo WhatsApp</span>
        </a>
      </div>
    </div>
  `,
  styleUrl: './quick-booking.component.scss',
})
export class QuickBookingComponent {
  private readonly wa = inject(WhatsappService);
  readonly place = input('agendamento-rapido');

  private static n = 0;
  protected readonly uid = `qb${++QuickBookingComponent.n}`;
  protected readonly areaOpts = areaOptions({ value: '', label: 'Todas as áreas', icon: 'stethoscope' });
  protected readonly area = signal<AreaId | ''>('');
  protected readonly person = signal('');

  protected readonly people = computed(() => memberOptions(this.area(), { value: '', label: 'Qualquer profissional', hint: 'A equipe indica o melhor horário' }));

  private readonly chosen = computed(() => ACTIVE_TEAM.find((m) => m.id === this.person()));

  protected readonly summary = computed(() => {
    const m = this.chosen();
    if (m) return ` com ${fullName(m)}`;
    const s = SPECIALTIES.find((x) => x.id === this.area());
    return s ? ` em ${s.name}` : '';
  });

  protected readonly href = computed(() => {
    const m = this.chosen();
    if (m) return this.wa.link({ kind: 'professional', message: m.whatsappMessage });
    const s = SPECIALTIES.find((x) => x.id === this.area());
    return this.wa.link(s ? this.wa.areaContext(s) : { kind: 'default' });
  });

  protected setArea(value: string): void {
    this.area.set(value as AreaId | '');
    const m = this.chosen();
    if (m && value && !m.areas.includes(value as AreaId)) this.person.set('');
  }
}
