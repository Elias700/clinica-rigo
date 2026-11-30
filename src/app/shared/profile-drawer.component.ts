import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, viewChild } from '@angular/core';
import { TeamUiService } from '../core/team-ui.service';
import { fullName, initials, registry, shortName } from '../core/data/team';
import { SPECIALTIES } from '../core/data/specialties';
import { WhatsappButtonComponent } from './whatsapp-button.component';
import { SpecialtyIconComponent } from './specialty-icon.component';
import { IconComponent } from './icon.component';

/**
 * Perfil do profissional em painel lateral (desktop) / folha inferior (celular).
 * <dialog> nativo com showModal(): foco preso, Esc fecha, aria-modal, resto da página inerte.
 * A bio só aparece se a clínica fornecer.
 */
@Component({
  selector: 'app-profile-drawer',
  imports: [WhatsappButtonComponent, SpecialtyIconComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dlg class="pd" aria-labelledby="pd-name" (cancel)="onCancel($event)" (click)="onBackdrop($event)">
      @if (member(); as m) {
        <div class="pd__panel">
          <button type="button" class="pd__close" (click)="close()" aria-label="Fechar perfil">
            <app-icon name="close" [size]="22" />
          </button>

          <div class="pd__photo">
            @if (m.photoBase) {
              <img [src]="m.photoBase + '-640.webp'" [attr.srcset]="m.photoBase + '-400.webp 400w, ' + m.photoBase + '-640.webp 640w, ' + m.photoBase + '-960.webp 960w, ' + m.photoBase + '-1280.webp 1280w'"
                sizes="(min-width: 768px) 34vw, 100vw" [alt]="m.photoAlt" width="640" height="800" decoding="async" />
            } @else {
              <div class="pd__ph" role="img" [attr.aria-label]="'Iniciais de ' + name()"><span aria-hidden="true">{{ ini() }}</span></div>
            }
          </div>

          <div class="pd__body">
            <span class="pd__chip">{{ m.area }}</span>
            <h2 id="pd-name" class="pd__name">{{ name() }}</h2>
            <p class="pd__reg">{{ reg() }}</p>

            @if (m.bio) {
              <p class="pd__bio">{{ m.bio }}</p>
            }

            @if (areas().length) {
              <h3 class="pd__sub">Áreas relacionadas na clínica</h3>
              <ul class="pd__areas" role="list">
                @for (s of areas(); track s.id) {
                  <li>
                    <span class="pd__icon"><app-specialty-icon [name]="s.icon" /></span>
                    <span><strong>{{ s.name }}</strong><br />{{ s.description }}</span>
                  </li>
                }
              </ul>
            }

            <div class="pd__cta">
              <app-whatsapp-button
                [place]="'perfil-' + m.id"
                [label]="'Agendar com ' + short()"
                [ariaLabel]="'Agendar com ' + name() + ' pelo WhatsApp (abre em nova aba)'"
                [context]="{ kind: 'professional', message: m.whatsappMessage }"
                size="lg"
                [block]="true"
              />
            </div>
          </div>
        </div>
      }
    </dialog>
  `,
  styleUrl: './profile-drawer.component.scss',
})
export class ProfileDrawerComponent {
  private readonly ui = inject(TeamUiService);
  private readonly dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  protected readonly member = this.ui.profile;
  protected readonly name = computed(() => (this.member() ? fullName(this.member()!) : ''));
  protected readonly short = computed(() => (this.member() ? shortName(this.member()!) : ''));
  protected readonly reg = computed(() => (this.member() ? registry(this.member()!) : ''));
  protected readonly ini = computed(() => (this.member() ? initials(this.member()!) : ''));
  protected readonly areas = computed(() => {
    const m = this.member();
    return m ? SPECIALTIES.filter((s) => m.areas.includes(s.id)) : [];
  });

  constructor() {
    effect(() => {
      const open = !!this.member();
      const d = this.dlg().nativeElement;
      if (open && !d.open) {
        d.showModal();
        d.querySelector<HTMLElement>('.pd__close')?.focus();
      } else if (!open && d.open) {
        d.close();
      }
    });
  }

  protected close(): void {
    this.ui.closeProfile();
  }

  protected onCancel(ev: Event): void {
    ev.preventDefault();
    this.close();
  }

  /** Clique fora do painel (no backdrop) fecha. */
  protected onBackdrop(ev: MouseEvent): void {
    if (ev.target === this.dlg().nativeElement) this.close();
  }
}
